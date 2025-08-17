(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [666],
  {
    6409: function (a, e, t) {
      "use strict";
      t.r(e);
      var l = t(7437),
        n = t(2265),
        r = t(755),
        o = t(2896),
        s = t(8369),
        c = t(3191);
      t(5046), t(4447);
      var i = t(759),
        d = t.n(i),
        p = t(6661),
        m = t.n(p);
      let u = () => {
          delete d().Icon.Default.prototype._getIconUrl,
            d().Icon.Default.mergeOptions({
              iconRetinaUrl:
                "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
              iconUrl:
                "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
              shadowUrl:
                "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
            });
        },
        _ = async () => {
          try {
            let a = await fetch("/api/metrics?endpoint=location-data");
            if (!a.ok) {
              let e = await a.text();
              throw (
                (console.error("API error (".concat(a.status, "): ").concat(e)),
                Error("API error: ".concat(a.status, " - ").concat(e)))
              );
            }
            let e = await a.json();
            if (e && Array.isArray(e.locations)) {
              let a = e.locations.filter(
                (a) =>
                  "number" == typeof a.latitude &&
                  "number" == typeof a.longitude &&
                  !isNaN(a.latitude) &&
                  !isNaN(a.longitude)
              );
              return (
                console.log(
                  "Found "
                    .concat(a.length, " valid locations out of ")
                    .concat(e.locations.length)
                ),
                a
              );
            }
            return console.error("No locations array in API response:", e), [];
          } catch (a) {
            return console.error("Error fetching location data:", a), [];
          }
        };
      e.default = () => {
        let [a, e] = (0, n.useState)([]),
          [t, i] = (0, n.useState)(!0),
          [p, g] = (0, n.useState)(null);
        return (
          (0, n.useEffect)(() => {
            u(),
              (async () => {
                i(!0), g(null);
                try {
                  let a = await _();
                  a.length > 0
                    ? e(a)
                    : g(
                        "No location data available. The API returned an empty dataset."
                      );
                } catch (a) {
                  console.error("Error loading map data:", a),
                    g(
                      "Failed to load map data: ".concat(
                        a instanceof Error ? a.message : String(a)
                      )
                    );
                } finally {
                  i(!1);
                }
              })();
          }, []),
          (0, l.jsxs)("div", {
            className: m().mapWrapper,
            children: [
              t &&
                (0, l.jsx)("div", {
                  className: m().mapOverlay,
                  children: (0, l.jsx)("div", {
                    className: m().loadingText,
                    children: "Loading data...",
                  }),
                }),
              p &&
                !t &&
                (0, l.jsx)("div", {
                  className: m().mapOverlay,
                  children: (0, l.jsx)("div", {
                    className: m().loadingText,
                    children: p,
                  }),
                }),
              !t &&
                !p &&
                0 === a.length &&
                (0, l.jsx)("div", {
                  className: m().mapOverlay,
                  children: (0, l.jsx)("div", {
                    className: m().loadingText,
                    children: "No data available",
                  }),
                }),
              (0, l.jsx)("div", {
                className: m().leafletGlobalStyles,
                children: (0, l.jsxs)(r.h, {
                  center: [25, 10],
                  zoom: 3,
                  zoomControl: !1,
                  dragging: !0,
                  scrollWheelZoom: !1,
                  touchZoom: !1,
                  doubleClickZoom: !1,
                  attributionControl: !1,
                  className: m().mapContainer,
                  children: [
                    (0, l.jsx)(o.I, {
                      url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
                      noWrap: !0,
                    }),
                    a.length > 0 &&
                      (0, l.jsx)(c.Z, {
                        chunkedLoading: !0,
                        maxClusterRadius: 60,
                        spiderfyOnMaxZoom: !1,
                        showCoverageOnHover: !1,
                        disableClusteringAtZoom: 8,
                        iconCreateFunction: (a) => {
                          let e, t;
                          let l = a.getChildCount();
                          return (
                            l < 10
                              ? ((e = 40), (t = m().clusterSmall))
                              : l < 25
                              ? ((e = 50), (t = m().clusterMedium))
                              : l < 50
                              ? ((e = 60), (t = m().clusterLarge))
                              : ((e = 70), (t = m().clusterXLarge)),
                            d().divIcon({
                              html: '<div class="'
                                .concat(m().clusterInner, '"><span>')
                                .concat(l, "</span></div>"),
                              className: ""
                                .concat(m().clusterContainer, " ")
                                .concat(t),
                              iconSize: d().point(e, e),
                              iconAnchor: d().point(e / 2, e / 2),
                            })
                          );
                        },
                        children: a.map((a, e) =>
                          (0, l.jsx)(
                            s.J,
                            {
                              position: { lat: a.latitude, lng: a.longitude },
                              icon: d().divIcon({
                                html: '<div class="'.concat(
                                  m().markerDot,
                                  '"><span>1</span></div>'
                                ),
                                className: m().customMarker,
                                iconSize: d().point(20, 20),
                                iconAnchor: d().point(10, 10),
                              }),
                            },
                            "".concat(a.id, "-").concat(e)
                          )
                        ),
                      }),
                  ],
                }),
              }),
              !t &&
                !p &&
                a.length > 0 &&
                (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsxs)("div", {
                      className: m().mapLegend,
                      children: [
                        (0, l.jsx)("div", {
                          className: m().legendTitle,
                          children: "Data Concentration",
                        }),
                        (0, l.jsx)("div", { className: m().legendScale }),
                        (0, l.jsxs)("div", {
                          className: m().legendLabels,
                          children: [
                            (0, l.jsx)("span", { children: "Low" }),
                            (0, l.jsx)("span", { children: "Medium" }),
                            (0, l.jsx)("span", { children: "High" }),
                          ],
                        }),
                      ],
                    }),
                    (0, l.jsxs)("a", {
                      href: "https://market.eidon.ai/stats",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: m().viewFullMap,
                      children: [
                        "View full interactive map ",
                        (0, l.jsx)("span", { children: "↗" }),
                      ],
                    }),
                  ],
                }),
            ],
          })
        );
      };
    },
    6661: function (a) {
      a.exports = {
        mapWrapper: "DataMap_mapWrapper__Hk_5Y",
        mapContainer: "DataMap_mapContainer__jhYFT",
        leafletGlobalStyles: "DataMap_leafletGlobalStyles__jlb2W",
        clusterContainer: "DataMap_clusterContainer__xQUSI",
        clusterInner: "DataMap_clusterInner__eLHKi",
        clusterSmall: "DataMap_clusterSmall___FFfC",
        clusterMedium: "DataMap_clusterMedium__5I_by",
        clusterLarge: "DataMap_clusterLarge__E_cOH",
        clusterXLarge: "DataMap_clusterXLarge__uBfAd",
        customMarker: "DataMap_customMarker__rRdzp",
        markerDot: "DataMap_markerDot__SQ7Aw",
        mapLegend: "DataMap_mapLegend__fKW1A",
        legendTitle: "DataMap_legendTitle__HHhvZ",
        legendScale: "DataMap_legendScale__B8SmL",
        legendLabels: "DataMap_legendLabels__dLp0i",
        viewFullMap: "DataMap_viewFullMap__tfmGH",
        mapOverlay: "DataMap_mapOverlay__Tjfa6",
        loadingText: "DataMap_loadingText__l3GNv",
      };
    },
  },
]);
