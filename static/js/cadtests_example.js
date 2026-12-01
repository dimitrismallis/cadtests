// Example shown in the "CADTests in action" section.
// Source: CADTests_Claude-4.6-Sonnet_Abstract/samples/00682075/summary.json
// Each test: title, type (assertion type), passed, log (pass or failure message), code.
window.CADTESTS_EXAMPLE = {
  prompt: "Create a 3D object that resembles a three step pedestal. First, you can create a side profile of the pedestal. " +
    "You can do it by creating three rectangles joined to each other. First draw a big rectangle that will represent the base level. " +
    "On top of this draw a smaller rectangle that represents the second step. On top of this second rectangle draw a third, " +
    "even smaller rectangle, that represents the third step. Make sure the three rectangles are connected and form a closed shape. " +
    "Extrude this profile to get a 3D model of the three step pedestal.",
  // Generated model (binary STL), embedded so the viewer also works when index.html is opened from disk.
  // Source file: static/models/00682075_generated.stl
  modelData: "U1RMIEV4cG9ydGVkIGJ5IE9wZW4gQ0FTQ0FERSBUZWNobm9sb2d5IFtkZXYub3BlbmNhc2NhZGUub3JnXQAAAAAAAAAAAAAAAAAAAAAAAAAsAAAAAAAAgAAAAAAAAIC/AAA0QgAAAAAAAAAAAAA0wgAAtMIAAAAAAAA0wgAAAAAAAAAAAAAAAAAAAAAAgAAAgL8AADRCAAAAAAAAAAAAADRCAAC0wgAAAAAAADTCAAC0wgAAAAAAAAAAgD8AAAAAAAAAAAAANEIAAAAAAACgQQAANEIAALTCAAAAAAAANEIAAAAAAAAAAAAAAACAPwAAAAAAAAAAAAA0QgAAAAAAAKBBAAA0QgAAtMIAAKBBAAA0QgAAtMIAAAAAAAAAAACAAAAAAAAAgD8AAPBBAAAAAAAAoEEAADRCAAC0wgAAoEEAADRCAAAAAAAAoEEAAAAAAAAAAAAAAACAPwAA8EEAAAAAAACgQQAA8EEAALTCAACgQQAANEIAALTCAACgQQAAAACAPwAAAAAAAAAAAADwQQAAAAAAACBCAADwQQAAtMIAAKBBAADwQQAAAAAAAKBBAAAAAIA/AAAAAAAAAAAAAPBBAAAAAAAAIEIAAPBBAAC0wgAAIEIAAPBBAAC0wgAAoEEAAAAAAIAAAAAAAACAPwAAcEEAAAAAAAAgQgAA8EEAALTCAAAgQgAA8EEAAAAAAAAgQgAAAAAAAAAAAAAAAIA/AABwQQAAAAAAACBCAABwQQAAtMIAACBCAADwQQAAtMIAACBCAAAAAIA/AAAAAAAAAAAAAHBBAAAAAAAAcEIAAHBBAAC0wgAAIEIAAHBBAAAAAAAAIEIAAAAAgD8AAAAAAAAAAAAAcEEAAAAAAABwQgAAcEEAALTCAABwQgAAcEEAALTCAAAgQgAAAAAAAAAAAAAAAIA/AABwQQAAAAAAAHBCAABwwQAAtMIAAHBCAABwQQAAtMIAAHBCAAAAAACAAAAAAAAAgD8AAHDBAAAAAAAAcEIAAHDBAAC0wgAAcEIAAHBBAAAAAAAAcEIAAAAAgL8AAAAAAAAAAAAAcMEAAAAAAAAgQgAAcMEAALTCAABwQgAAcMEAAAAAAABwQgAAAACAvwAAAAAAAAAAAABwwQAAAAAAACBCAABwwQAAtMIAACBCAABwwQAAtMIAAHBCAAAAAACAAAAAAAAAgD8AAPDBAAAAAAAAIEIAAHDBAAC0wgAAIEIAAHDBAAAAAAAAIEIAAAAAAAAAAAAAAACAPwAA8MEAAAAAAAAgQgAA8MEAALTCAAAgQgAAcMEAALTCAAAgQgAAAACAvwAAAAAAAAAAAADwwQAAAAAAAKBBAADwwQAAtMIAACBCAADwwQAAAAAAACBCAAAAAIC/AAAAAAAAAAAAAPDBAAAAAAAAoEEAAPDBAAC0wgAAoEEAAPDBAAC0wgAAIEIAAAAAAIAAAAAAAACAPwAANMIAAAAAAACgQQAA8MEAALTCAACgQQAA8MEAAAAAAACgQQAAAAAAAAAAAAAAAIA/AAA0wgAAAAAAAKBBAAA0wgAAtMIAAKBBAADwwQAAtMIAAKBBAAAAAIC/AAAAAAAAAAAAADTCAAAAAAAAAAAAADTCAAC0wgAAoEEAADTCAAAAAAAAoEEAAAAAgL8AAAAAAAAAAAAANMIAAAAAAAAAAAAANMIAALTCAAAAAAAANMIAALTCAACgQQAAAAAAAAAAgD8AAAAAAADwwQAAAAAAAKBBAADwwQAAAAAAACBCAABwwQAAAAAAACBCAAAAAAAAAACAPwAAAAAAAHBBAAAAAAAAcEIAAHDBAAAAAAAAIEIAAHDBAAAAAAAAcEIAAAAAAAAAAIA/AAAAAAAANMIAAAAAAAAAAAAANMIAAAAAAACgQQAA8MEAAAAAAACgQQAAAAAAAAAAgD8AAACAAABwQQAAAAAAACBCAABwwQAAAAAAACBCAABwQQAAAAAAAHBCAAAAAAAAAACAPwAAAIAAAPBBAAAAAAAAoEEAAHBBAAAAAAAAIEIAAPBBAAAAAAAAIEIAAAAAAAAAAIA/AAAAAAAA8EEAAAAAAACgQQAA8MEAAAAAAACgQQAAcMEAAAAAAAAgQgAAAAAAAAAAgD8AAAAAAADwQQAAAAAAAKBBAABwwQAAAAAAACBCAABwQQAAAAAAACBCAAAAAAAAAACAPwAAAIAAADRCAAAAAAAAAAAAAPBBAAAAAAAAoEEAADRCAAAAAAAAoEEAAAAAAAAAAIA/AAAAAAAANEIAAAAAAAAAAAAANMIAAAAAAAAAAAAA8MEAAAAAAACgQQAAAAAAAAAAgD8AAAAAAAA0QgAAAAAAAAAAAADwwQAAAAAAAKBBAADwQQAAAAAAAKBBAAAAAAAAAACAvwAAAAAAAPDBAAC0wgAAoEEAAHDBAAC0wgAAIEIAAPDBAAC0wgAAIEIAAAAAAIAAAIC/AAAAAAAAcEEAALTCAABwQgAAcMEAALTCAABwQgAAcMEAALTCAAAgQgAAAAAAAAAAgL8AAAAAAAA0wgAAtMIAAAAAAADwwQAAtMIAAKBBAAA0wgAAtMIAAKBBAAAAAAAAAACAvwAAAAAAAHBBAAC0wgAAIEIAAHBBAAC0wgAAcEIAAHDBAAC0wgAAIEIAAAAAAAAAAIC/AAAAAAAA8EEAALTCAACgQQAA8EEAALTCAAAgQgAAcEEAALTCAAAgQgAAAAAAAAAAgL8AAAAAAADwQQAAtMIAAKBBAABwwQAAtMIAACBCAADwwQAAtMIAAKBBAAAAAAAAAACAvwAAAAAAAPBBAAC0wgAAoEEAAHBBAAC0wgAAIEIAAHDBAAC0wgAAIEIAAAAAAAAAAIC/AAAAAAAANEIAALTCAAAAAAAANEIAALTCAACgQQAA8EEAALTCAACgQQAAAAAAAAAAgL8AAAAAAAA0QgAAtMIAAAAAAADwwQAAtMIAAKBBAAA0wgAAtMIAAAAAAAAAAAAAAACAvwAAAAAAADRCAAC0wgAAAAAAAPBBAAC0wgAAoEEAAPDBAAC0wgAAoEEAAA==",
  tests: [
    {
      title: "Verifies the model is a single solid",
      type: "solid_shell_validity",
      passed: true,
      log: "Solid count is 1, matches expected 1 for a single pedestal",
      code:
`solid_count = final_result.solids().size()
check(
    solid_count == 1,
    f'Solid count is {solid_count}, matches expected 1 for a single pedestal',
    f'Three-step pedestal must be a single solid, found {solid_count} solids',
)`
    },
    {
      title: "Verifies the model has exactly 10 planar faces (consistent with a 3-step staircase extrusion)",
      type: "topology_checks",
      passed: false,
      log: "Three-step extruded pedestal should have 10 planar faces, found 14",
      code:
`planar_face_count = final_result.faces('%Plane').size()
check(
    planar_face_count == 10,
    f'Planar face count is {planar_face_count}, matches expected 10 for a 3-step extruded pedestal',
    f'Three-step extruded pedestal should have 10 planar faces, found {planar_face_count}',
)`
    },
    {
      title: "Verifies the model has no circular/curved edges",
      type: "geometry_types",
      passed: true,
      log: "Circular edge count is 0, confirming no curves (all rectangular geometry)",
      code:
`circular_edge_count = final_result.edges('%Circle').size()
check(
    circular_edge_count == 0,
    f'Circular edge count is {circular_edge_count}, confirming no curves (all rectangular geometry)',
    f'Three-step pedestal from rectangles should have 0 circular edges, found {circular_edge_count}',
)`
    },
    {
      title: "Verifies the fill ratio is consistent with a 3-step staircase (between 0.3 and 0.85)",
      type: "volumetric_checks",
      passed: true,
      log: "Fill ratio is 0.6667, within expected range (0.3-0.95) for a 3-step pedestal",
      code:
`bbox = final_result.val().BoundingBox()
bbox_volume = bbox.xlen * bbox.ylen * bbox.zlen
actual_volume = final_result.val().Volume()
fill_ratio = actual_volume / bbox_volume
check(
    0.3 < fill_ratio < 0.95,
    f'Fill ratio is {fill_ratio:.4f}, within expected range (0.3-0.95) for a 3-step pedestal',
    f'Three-step pedestal fill ratio should be between 0.3 and 0.95, got {fill_ratio:.4f}',
)`
    },
    {
      title: "Verifies the model has a uniform depth (extrusion depth equals one bounding box dimension)",
      type: "dimensions_ratios",
      passed: true,
      log: "Smallest dimension is 60.000, model is non-degenerate in all 3 axes (extrusion is valid)",
      code:
`bbox = final_result.val().BoundingBox()
dims = sorted([bbox.xlen, bbox.ylen, bbox.zlen])
# For an extruded staircase: one dimension is the extrusion depth (uniform, not stepped)
# The profile spans two axes; the extrusion is along the third
# We check that the model is non-degenerate in all three axes
check(
    dims[0] > dims[2] * 0.01,
    f'Smallest dimension is {dims[0]:.3f}, model is non-degenerate in all 3 axes (extrusion is valid)',
    f'Model should be 3D with non-negligible depth in all axes, smallest dim={dims[0]:.3f} vs largest={dims[2]:.3f}',
)`
    },
  ],
};
