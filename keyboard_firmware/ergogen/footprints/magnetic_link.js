// Magnetic connector: Adafruit 5359 (Shenzhen Yiwei MG05254-R-RA-1N1S flat side, MG05254-M-RA-1N1S spring side).
// Hole pattern from the maker's drawings, rev X1: 0.8 mm holes, 1.8 mm pads, 2.54 mm apart.
// The holes sit 5.4 mm behind the front face. The body is 20.08 long, 4.0 deep and 4.2 high.
// Mount both sides on the TOP of their boards. "face" is the direction the contacts point: 1 = right, -1 = left.
// Top to bottom: 5V, left-to-right data, right-to-left data, detect, GND.
// The right half connects "detect" to GND, so the left half can tell that it is attached.
module.exports = {
  params: { designator: 'J', face: 1, P5V: { type: 'net', value: 'P5V' }, L2R: { type: 'net', value: 'LINK_L2R' },
    R2L: { type: 'net', value: 'LINK_R2L' }, DET: { type: 'net', value: 'DETECT' }, GND: { type: 'net', value: 'GND' } },
  body: p => {
    const pins = [['5V', p.P5V], ['L>R', p.L2R], ['R>L', p.R2L], ['DET', p.DET], ['GND', p.GND]]
    return `
  (footprint "kb:magnetic_link_adafruit_5359" (layer "F.Cu") ${p.at}
    (property "Reference" "${p.ref}" (at 0 -11.5 ${p.r}) (layer "F.SilkS") ${p.ref_hide} (effects (font (size 1 1) (thickness 0.15))))
    (property "Value" "Adafruit 5359" (at 0 11.5 ${p.r}) (layer "F.Fab") (effects (font (size 0.8 0.8) (thickness 0.12))))
    (attr through_hole)
    (fp_rect (start ${p.face * 1.4} -10.04) (end ${p.face * 5.4} 10.04) (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab"))
    (fp_rect (start ${p.face * -1.15} -10.29) (end ${p.face * 5.65} 10.29) (stroke (width 0.05) (type solid)) (fill none) (layer "F.CrtYd"))
    ${pins.map(([l, n], i) => `(pad "${i + 1}" thru_hole ${i ? 'circle' : 'rect'} (at 0 ${-5.08 + i * 2.54} ${p.r}) (size 1.8 1.8) (drill 0.8) (layers "*.Cu" "*.Mask") ${n})`).join('\n    ')}
  )`
  }
}
