// Generic two-pad surface-mount part, placed on the back of the board.
// Used for diodes (SOD-123), capacitors, resistors and the fuse.
// Pad 1 is on the left when seen in the layout. For a diode, pad 1 is the cathode (striped end).
module.exports = {
  params: { designator: 'C', label: '', gap: 2, w: 1, h: 1.3, bar: false,
    one: { type: 'net', value: undefined }, two: { type: 'net', value: undefined } },
  body: p => `
  (footprint "kb:smd_2pad" (layer "B.Cu") ${p.at}
    (property "Reference" "${p.ref}" (at 0 ${p.h / 2 + 0.9} ${p.r}) (layer "B.SilkS") ${p.ref_hide} (effects (font (size 0.8 0.8) (thickness 0.12)) (justify mirror)))
    (property "Value" "${p.label}" (at 0 0 ${p.r}) (layer "B.Fab") (effects (font (size 0.6 0.6) (thickness 0.1)) (justify mirror)))
    (attr smd)
    ${p.bar ? `(fp_line (start ${-p.gap / 2 - p.w / 2 - 0.35} ${-p.h / 2}) (end ${-p.gap / 2 - p.w / 2 - 0.35} ${p.h / 2}) (layer "B.SilkS") (stroke (width 0.2) (type solid)))` : ''}
    (pad "1" smd rect (at ${-p.gap / 2} 0 ${p.r}) (size ${p.w} ${p.h}) (layers "B.Cu" "B.Paste" "B.Mask") ${p.one})
    (pad "2" smd rect (at ${p.gap / 2} 0 ${p.r}) (size ${p.w} ${p.h}) (layers "B.Cu" "B.Paste" "B.Mask") ${p.two})
  )`
}
