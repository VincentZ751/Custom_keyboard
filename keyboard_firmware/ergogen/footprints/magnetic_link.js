// Magnetic connector: JHYOSSTHI 5-pin right angle, sold on Amazon in packs of 2 pairs (listing "2 Pair Magnetic
// Pogopin Connectors ... (5Pin)"). Sizes from the seller's Male and Female drawings. MEASURE THE REAL PART BEFORE ORDERING BOARDS.
// Pins 0.7 mm across, 2.54 mm apart, 5.65 +/- 0.15 mm behind the front face. The 1.0 mm holes allow for that tolerance.
// Body 20.08 long, 4.0 deep, 4.0 high, with a flange 22.08 long and 1 mm thick, starting 2 mm behind the front face.
// Mount both sides on the TOP of their boards. "face" is the direction the contacts point: 1 = right, -1 = left.
// Top to bottom: 5V, left-to-right data, right-to-left data, detect, GND.
// The right half connects "detect" to GND, so the left half can tell that it is attached.
module.exports = {
  params: { designator: 'J', face: 1, P5V: { type: 'net', value: 'P5V' }, L2R: { type: 'net', value: 'LINK_L2R' },
    R2L: { type: 'net', value: 'LINK_R2L' }, DET: { type: 'net', value: 'DETECT' }, GND: { type: 'net', value: 'GND' } },
  body: p => {
    const pins = [['5V', p.P5V], ['L>R', p.L2R], ['R>L', p.R2L], ['DET', p.DET], ['GND', p.GND]]
    return `
  (footprint "kb:magnetic_link_5pin_right_angle" (layer "F.Cu") ${p.at}
    (property "Reference" "${p.ref}" (at 0 -12.2 ${p.r}) (layer "F.SilkS") ${p.ref_hide} (effects (font (size 1 1) (thickness 0.15))))
    (property "Value" "Magnetic 5-pin 2.54mm" (at 0 12.2 ${p.r}) (layer "F.Fab") (effects (font (size 0.8 0.8) (thickness 0.12))))
    (attr through_hole)
    (fp_rect (start ${p.face * 1.65} -10.04) (end ${p.face * 5.65} 10.04) (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab"))
    (fp_rect (start ${p.face * 2.65} -11.04) (end ${p.face * 3.65} 11.04) (stroke (width 0.1) (type solid)) (fill none) (layer "F.Fab"))
    (fp_rect (start ${p.face * -1.1} -11.29) (end ${p.face * 5.9} 11.29) (stroke (width 0.05) (type solid)) (fill none) (layer "F.CrtYd"))
    ${pins.map(([l, n], i) => `(pad "${i + 1}" thru_hole ${i ? 'circle' : 'rect'} (at 0 ${-5.08 + i * 2.54} ${p.r}) (size 1.7 1.7) (drill 1) (layers "*.Cu" "*.Mask") ${n})`).join('\n    ')}
  )`
  }
}
