// nice!nano-style nRF52840 board, face up on the front of the board, USB at the top.
// The controller has 13 holes per side. The two battery holes at the USB end (B- and B+)
// are not used, so this has the other 12 per side. Labels match the ones printed on the controller.
const L = ['P006', 'P008', 'GND', 'GND', 'P017', 'P020', 'P022', 'P024', 'P100', 'P011', 'P104', 'P106']
const R = ['RAW', 'GND', 'RST', 'VCC', 'P031', 'P029', 'P002', 'P115', 'P113', 'P111', 'P010', 'P009']
const params = { designator: 'MCU' }
for (const n of [...L, ...R]) params[n] = { type: 'net', value: n }
module.exports = {
  params,
  body: p => {
    const row = (name, i, s) => `
    (pad "${s < 0 ? 24 - i : 1 + i}" thru_hole circle (at ${s * 7.62} ${-12.7 + i * 2.54} ${p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${p[name]})
    (fp_text user "${name.replace(/^P/, '')}" (at ${s * 5.2} ${-12.7 + i * 2.54} ${p.r}) (layer "F.SilkS") (effects (font (size 0.8 0.8) (thickness 0.12))))`
    return `
  (footprint "kb:nRF52840_13hole" (layer "F.Cu") ${p.at}
    (property "Reference" "${p.ref}" (at 0 -8 ${p.r}) (layer "F.SilkS") ${p.ref_hide} (effects (font (size 1 1) (thickness 0.15))))
    (property "Value" "nice!nano-style nRF52840" (at 0 0 ${p.r}) (layer "F.Fab") (effects (font (size 0.8 0.8) (thickness 0.12))))
    (attr through_hole)
    (fp_rect (start -9 -16.5) (end 9 16.5) (layer "F.Fab") (stroke (width 0.12) (type solid)) (fill none))
    (fp_text user "USB" (at 0 -14.5 ${p.r}) (layer "F.SilkS") (effects (font (size 1 1) (thickness 0.15))))
    ${L.map((n, i) => row(n, i, -1)).join('')}
    ${R.map((n, i) => row(n, i, 1)).join('')}
  )`
  }
}
