// SN74AHCT1G126 level shifter in SOT-23-5 (DBV), on the back of the board.
// Pins: 1 = OE (on when high), 2 = A (in), 3 = GND, 4 = Y (out), 5 = VCC
// Seen from the front, so the pin columns are mirrored compared with the datasheet's top view.
module.exports = {
  params: { designator: 'IC', OE: { type: 'net', value: 'P5V' }, A: { type: 'net', value: 'LED_DATA' },
    GND: { type: 'net', value: 'GND' }, Y: { type: 'net', value: 'LED_5V' }, VCC: { type: 'net', value: 'P5V' } },
  body: p => {
    const pad = (n, x, y, net) => `(pad "${n}" smd rect (at ${x} ${y} ${p.r}) (size 1.1 0.6) (layers "B.Cu" "B.Paste" "B.Mask") ${net})`
    return `
  (footprint "kb:SOT-23-5" (layer "B.Cu") ${p.at}
    (property "Reference" "${p.ref}" (at 0 2.4 ${p.r}) (layer "B.SilkS") ${p.ref_hide} (effects (font (size 0.8 0.8) (thickness 0.12)) (justify mirror)))
    (property "Value" "SN74AHCT1G126DBV" (at 0 0 ${p.r}) (layer "B.Fab") (effects (font (size 0.4 0.4) (thickness 0.08)) (justify mirror)))
    (attr smd)
    (fp_circle (center 2.3 -0.95) (end 2.45 -0.95) (layer "B.SilkS") (stroke (width 0.2) (type solid)) (fill solid))
    ${pad(1, 1.3, -0.95, p.OE)}
    ${pad(2, 1.3, 0, p.A)}
    ${pad(3, 1.3, 0.95, p.GND)}
    ${pad(4, -1.3, 0.95, p.Y)}
    ${pad(5, -1.3, -0.95, p.VCC)}
  )`
  }
}
