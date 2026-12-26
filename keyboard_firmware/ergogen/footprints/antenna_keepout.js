// Keeps copper off both sides of the board under the controller's Bluetooth antenna.
// Place it at the same spot and angle as the controller.
module.exports = {
  params: {},
  body: p => `
  (zone (net 0) (net_name "") (layers "F.Cu" "B.Cu") (name "antenna") (hatch edge 1)
    (connect_pads (clearance 0))
    (min_thickness 0.25)
    (keepout (tracks not_allowed) (vias not_allowed) (pads allowed) (copperpour not_allowed) (footprints allowed))
    (fill (thermal_gap 0.5) (thermal_bridge_width 0.5))
    (polygon (pts ${[[-6.3, 12.5], [6.3, 12.5], [6.3, 17], [-6.3, 17]].map(([x, y]) => `(xy ${p.eaxy(x, y)})`).join(' ')}))
  )`
}
