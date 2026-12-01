// Example shown in the "CADTests in action" section.
// Source: samples/00001817/summary.json (7 of 15 tests shown).
// The prompt drops the dataset's leading "Write Python code using CADQuery to".
// Each test: title, type (assertion type), passed, log (pass or failure message), code.
window.CADTESTS_EXAMPLE = {
  prompt: "Create a table with four legs. First, create a rectangle, and then create four long extruded squares that link to the bottom of each corner of the rectangle.",
  // Generated model (binary STL), embedded so the viewer also works when index.html is opened from disk.
  // Source file: static/models/00001817_generated.stl
  modelData: "U1RMIEV4cG9ydGVkIGJ5IE9wZW4gQ0FTQ0FERSBUZWNobm9sb2d5IFtkZXYub3BlbmNhc2NhZGUub3JnXQAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAACAvwAAAAAAAAAAAABwwgAA8EEAAKDAAABwwgAAIEIAAILCAABwwgAA8EEAAILCAAAAAIC/AAAAAAAAAIAAAHDCAAAgQgAAoEAAAHDCAAAgQgAAgsIAAHDCAADwQQAAoMAAAAAAgL8AAAAAAAAAgAAAcMIAAPDBAACgwAAAcMIAAPDBAACCwgAAcMIAACDCAACCwgAAAACAvwAAAAAAAAAAAABwwgAAIMIAAKBAAABwwgAA8EEAAKDAAABwwgAA8MEAAKDAAAAAAIC/AAAAAAAAAAAAAHDCAAAgwgAAoEAAAHDCAADwwQAAoMAAAHDCAAAgwgAAgsIAAAAAgL8AAAAAAAAAAAAAcMIAACDCAACgQAAAcMIAACBCAACgQAAAcMIAAPBBAACgwAAAAAAAAAAAgL8AAACAAABIwgAAIMIAAKDAAABwwgAAIMIAAILCAABIwgAAIMIAAILCAAAAAAAAAACAvwAAAAAAAHDCAAAgwgAAoEAAAHDCAAAgwgAAgsIAAEjCAAAgwgAAoMAAAAAAAAAAAIC/AAAAAAAASEIAACDCAACgwAAASEIAACDCAACCwgAAcEIAACDCAACCwgAAAAAAAAAAgL8AAAAAAABIQgAAIMIAAKDAAABwwgAAIMIAAKBAAABIwgAAIMIAAKDAAAAAAAAAAACAvwAAAIAAAHBCAAAgwgAAoEAAAEhCAAAgwgAAoMAAAHBCAAAgwgAAgsIAAAAAAIAAAIC/AAAAAAAAcEIAACDCAACgQAAAcMIAACDCAACgQAAASEIAACDCAACgwAAAAAAAgAAAAAAAAIC/AABIwgAA8EEAAKDAAABwwgAA8MEAAKDAAABwwgAA8EEAAKDAAAAAAAAAAAAAgAAAgL8AAEjCAADwQQAAoMAAAEjCAADwwQAAoMAAAHDCAADwwQAAoMAAAAAAAAAAAAAAAACAvwAASEIAACDCAACgwAAASMIAACDCAACgwAAASMIAAPDBAACgwAAAAAAAgAAAAIAAAIC/AABIQgAA8MEAAKDAAABIQgAAIMIAAKDAAABIwgAA8MEAAKDAAAAAAAAAAAAAAAAAgL8AAEhCAADwwQAAoMAAAEjCAADwwQAAoMAAAEjCAADwQQAAoMAAAAAAAAAAAAAAAACAvwAASEIAAPBBAACgwAAASMIAAPBBAACgwAAASMIAACBCAACgwAAAAAAAgAAAAIAAAIC/AABIQgAA8EEAAKDAAABIQgAA8MEAAKDAAABIwgAA8EEAAKDAAAAAAACAAAAAgAAAgL8AAEhCAAAgQgAAoMAAAEhCAADwQQAAoMAAAEjCAAAgQgAAoMAAAAAAAAAAAACAAACAvwAAcEIAAPBBAACgwAAAcEIAAPDBAACgwAAASEIAAPDBAACgwAAAAAAAgAAAAAAAAIC/AABwQgAA8EEAAKDAAABIQgAA8MEAAKDAAABIQgAA8EEAAKDAAAAAAAAAAACAvwAAAIAAAEjCAADwQQAAoMAAAHDCAADwQQAAgsIAAEjCAADwQQAAgsIAAAAAAIAAAIC/AAAAAAAASMIAAPBBAACgwAAAcMIAAPBBAACgwAAAcMIAAPBBAACCwgAAAAAAgAAAAAAAAIC/AABIwgAAIEIAAILCAABwwgAA8EEAAILCAABwwgAAIEIAAILCAAAAAAAAAAAAgAAAgL8AAEjCAAAgQgAAgsIAAEjCAADwQQAAgsIAAHDCAADwQQAAgsIAAAAAAAAAAIA/AAAAAAAASMIAACBCAACgwAAASMIAACBCAACCwgAAcMIAACBCAACCwgAAAAAAAAAAgD8AAAAAAABwwgAAIEIAAKBAAABIwgAAIEIAAKDAAABwwgAAIEIAAILCAAAAAAAAAACAPwAAAAAAAEhCAAAgQgAAoMAAAHBCAAAgQgAAgsIAAEhCAAAgQgAAgsIAAAAAAAAAAIA/AAAAAAAASEIAACBCAACgwAAASMIAACBCAACgwAAAcMIAACBCAACgQAAAAAAAAAAAgD8AAAAAAABwQgAAIEIAAKBAAABwQgAAIEIAAILCAABIQgAAIEIAAKDAAAAAAAAAAACAPwAAAAAAAHBCAAAgQgAAoEAAAEhCAAAgQgAAoMAAAHDCAAAgQgAAoEAAAAAAAAAAAAAAAACAPwAAcEIAACBCAACgQAAAcMIAACBCAACgQAAAcMIAACDCAACgQAAAAAAAAAAAAAAAAIA/AABwQgAAIEIAAKBAAABwwgAAIMIAAKBAAABwQgAAIMIAAKBAAAAAAIA/AAAAAAAAAAAAAHBCAADwQQAAoMAAAHBCAADwQQAAgsIAAHBCAAAgQgAAgsIAAAAAgD8AAAAAAAAAAAAAcEIAACBCAACgQAAAcEIAAPBBAACgwAAAcEIAACBCAACCwgAAAACAPwAAAAAAAAAAAABwQgAA8MEAAKDAAABwQgAAIMIAAILCAABwQgAA8MEAAILCAAAAAIA/AAAAAAAAAAAAAHBCAAAgwgAAoEAAAHBCAADwwQAAoMAAAHBCAADwQQAAoMAAAAAAgD8AAAAAAAAAAAAAcEIAACDCAACgQAAAcEIAACDCAACCwgAAcEIAAPDBAACgwAAAAACAPwAAAIAAAAAAAABwQgAAIMIAAKBAAABwQgAA8EEAAKDAAABwQgAAIEIAAKBAAAAAAACAAAAAAAAAgL8AAHBCAADwwQAAgsIAAEhCAAAgwgAAgsIAAEhCAADwwQAAgsIAAAAAAAAAAACAAACAvwAAcEIAAPDBAACCwgAAcEIAACDCAACCwgAASEIAACDCAACCwgAAAACAvwAAAAAAAAAAAABIQgAAIMIAAKDAAABIQgAA8MEAAILCAABIQgAAIMIAAILCAAAAAIC/AAAAAAAAAAAAAEhCAAAgwgAAoMAAAEhCAADwwQAAoMAAAEhCAADwwQAAgsIAAAAAAAAAAIA/AAAAAAAASMIAAPDBAACgwAAASMIAAPDBAACCwgAAcMIAAPDBAACCwgAAAAAAAAAAgD8AAAAAAABIwgAA8MEAAKDAAABwwgAA8MEAAILCAABwwgAA8MEAAKDAAAAAAACAAAAAAAAAgL8AAEjCAADwwQAAgsIAAHDCAAAgwgAAgsIAAHDCAADwwQAAgsIAAAAAAAAAAACAAACAvwAASMIAAPDBAACCwgAASMIAACDCAACCwgAAcMIAACDCAACCwgAAAACAvwAAAAAAAAAAAABIQgAA8EEAAKDAAABIQgAAIEIAAILCAABIQgAA8EEAAILCAAAAAIC/AAAAAAAAAAAAAEhCAADwQQAAoMAAAEhCAAAgQgAAoMAAAEhCAAAgQgAAgsIAAAAAAAAAAIC/AAAAgAAAcEIAAPBBAACgwAAASEIAAPBBAACCwgAAcEIAAPBBAACCwgAAAAAAgAAAgL8AAAAAAABwQgAA8EEAAKDAAABIQgAA8EEAAKDAAABIQgAA8EEAAILCAAAAAAAAAACAPwAAAAAAAHBCAADwwQAAoMAAAHBCAADwwQAAgsIAAEhCAADwwQAAgsIAAAAAAAAAAIA/AAAAAAAAcEIAAPDBAACgwAAASEIAAPDBAACCwgAASEIAAPDBAACgwAAAAACAPwAAAAAAAAAAAABIwgAAIMIAAKDAAABIwgAAIMIAAILCAABIwgAA8MEAAILCAAAAAIA/AAAAgAAAAAAAAEjCAAAgwgAAoMAAAEjCAADwwQAAgsIAAEjCAADwwQAAoMAAAAAAgD8AAAAAAAAAAAAASMIAAPBBAACgwAAASMIAAPBBAACCwgAASMIAACBCAACCwgAAAACAPwAAAIAAAAAAAABIwgAA8EEAAKDAAABIwgAAIEIAAILCAABIwgAAIEIAAKDAAAAAAACAAAAAAAAAgL8AAHBCAAAgQgAAgsIAAEhCAADwQQAAgsIAAEhCAAAgQgAAgsIAAAAAAAAAAACAAACAvwAAcEIAACBCAACCwgAAcEIAAPBBAACCwgAASEIAAPBBAACCwgAA",
  tests: [
    {
      title: "Verifies the model consists of exactly 1 unified solid (tabletop + 4 fused legs)",
      type: "solid_shell_validity",
      passed: true,
      log: "Solid count is 1, consistent with a unified table solid",
      code:
`solid_count = final_result.solids().size()
check(solid_count == 1, f'Solid count is {solid_count}, consistent with a unified table solid', f'Table should be 1 unified solid, found {solid_count}')`
    },
    {
      title: "Verifies all faces in the model are planar (table top and legs are all box-like shapes)",
      type: "geometry_types",
      passed: true,
      log: "All 18 faces are planar, consistent with a box-like table and square legs",
      code:
`total_faces = final_result.faces().size()
planar_faces = final_result.faces('%Plane').size()
check(planar_faces == total_faces, f'All {planar_faces} faces are planar, consistent with a box-like table and square legs', f'All faces should be planar for a table made of rectangles/squares, found {planar_faces} planar out of {total_faces} total')`
    },
    {
      title: "Verifies the model has no circular edges (consistent with a fully prismatic table)",
      type: "geometry_types",
      passed: true,
      log: "Model has 0 circular edges, confirming purely rectangular geometry",
      code:
`circular_edges = final_result.edges('%Circle').size()
check(circular_edges == 0, f'Model has {circular_edges} circular edges, confirming purely rectangular geometry', f'Table should have no circular edges, found {circular_edges}')`
    },
    {
      title: "Verifies the total face count is exactly 18, matching a rectangular tabletop fused with four square-leg prisms at corners",
      type: "topology_checks",
      passed: true,
      log: "Model has 18 faces, matching the expected 18 for a tabletop fused with 4 corner legs",
      code:
`total_faces = final_result.faces().size()
check(total_faces == 18, f'Model has {total_faces} faces, matching the expected 18 for a tabletop fused with 4 corner legs', f'Table (top + 4 corner legs, fused) should have exactly 18 faces, found {total_faces}')`
    },
    {
      title: "Verifies the total vertex count is exactly 32, matching a tabletop fused with four square-leg prisms at corners",
      type: "topology_checks",
      passed: true,
      log: "Model has 32 vertices, matching expected 32 for a tabletop fused with 4 corner legs",
      code:
`total_vertices = final_result.vertices().size()
check(total_vertices == 32, f'Model has {total_vertices} vertices, matching expected 32 for a tabletop fused with 4 corner legs', f'Table (top + 4 corner legs, fused) should have exactly 32 vertices, found {total_vertices}')`
    },
    {
      title: "Verifies the bounding box aspect ratio (largest/smallest) is in a reasonable range for a table with long legs but not pathologically extreme",
      type: "dimensions_ratios",
      passed: true,
      log: "Bounding box aspect ratio (largest/smallest) is 1.714, within reasonable bounds for a table with long legs",
      code:
`bbox = final_result.val().BoundingBox()
dims = sorted([bbox.xlen, bbox.ylen, bbox.zlen])
aspect_ratio = dims[2] / dims[0]
check(aspect_ratio > 1.5 and aspect_ratio < 20.0, f'Bounding box aspect ratio (largest/smallest) is {aspect_ratio:.3f}, within reasonable bounds for a table with long legs', f'Table with long legs should have aspect ratio between 1.5 and 20.0, found {aspect_ratio:.3f}')`
    },
    {
      title: "Verifies that the 4 smallest faces (leg bottoms) have a square aspect ratio, confirming legs are extruded squares not rectangles",
      type: "dimensions_ratios",
      passed: true,
      log: "Smallest leg bottom face aspect ratio is 1.000, confirming leg cross-sections are square (ratio close to 1.0)",
      code:
`all_faces = final_result.faces().vals()
face_areas = [(f.Area(), f) for f in all_faces]
face_areas_sorted = sorted(face_areas, key=lambda x: x[0])
# The 4 smallest faces should be the leg bottoms (square cross-sections)
leg_bottom_faces = [f for _, f in face_areas_sorted[:4]]
leg_aspect_ratios = []
for face in leg_bottom_faces:
    fb = face.BoundingBox()
    face_dims = sorted([fb.xlen, fb.ylen, fb.zlen])
    # The two non-degenerate dims of the face define its shape
    nonzero_dims = [d for d in face_dims if d > max(face_dims) * 0.01]
    if len(nonzero_dims) >= 2:
        ratio = nonzero_dims[0] / nonzero_dims[-1]
    else:
        ratio = 1.0
    leg_aspect_ratios.append(ratio)
min_ratio = min(leg_aspect_ratios)
check(min_ratio > 0.75, f'Smallest leg bottom face aspect ratio is {min_ratio:.3f}, confirming leg cross-sections are square (ratio close to 1.0)', f'Leg bottom faces should be square (aspect ratio > 0.75), but found minimum ratio {min_ratio:.3f} — legs appear to be rectangular, not square')`
    },
  ],
};
