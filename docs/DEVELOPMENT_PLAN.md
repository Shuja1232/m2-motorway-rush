# M-2 Motorway Rush — Improvement Plan

This plan keeps M2 Motorway Rush as the primary game. STRADA remains a separate project and is a reference for selected engineering and presentation improvements only. Motorway Madness is a visual/gameplay reference, not a source-code dependency.

## Safety rules

- Work on the `m2-improvement-plan` branch first; keep `main` unchanged until a change is reviewed and validated.
- Preserve the existing Rush gameplay systems and route/world data unless an audit proves a specific correction is needed.
- Do not copy STRADA files or third-party assets wholesale. Port only clearly needed techniques or original code after checking compatibility and licences.
- Preserve upstream credits and source notices. Audit model licences before redistributing or monetizing; replace or obtain permission for non-commercial assets.
- Keep changes small, reversible, and tested on desktop plus iPad/mobile before merging.

## Work sequence

### 1. Baseline and inventory
- Record the current commit, file inventory, package scripts, dependencies, and current browser/server startup path.
- Identify existing tests, build checks, runtime errors, and mobile performance constraints.
- Capture a known-good baseline before touching gameplay code.

### 2. M-2 route-data reconciliation
- Compare Rush's OSM/SRTM profile with STRADA's OSM carriageway lines and Copernicus DEM survey.
- Reconcile route start/end, chainage, coordinates, direction, lane count, elevation, and route length. Current datasets disagree (Rush profile about 336.8 km; STRADA survey about 350.1 km); do not stretch or silently blend them.
- Verify every bridge/waterway crossing and distinguish river bridges, canals, drains, road/rail overpasses, and mapped streams.
- Verify interchange names/numbers and advance-warning sign locations from authoritative signage / mapping evidence.
- Keep source, licence, confidence, and last-verified date with each data record.

### 3. Service areas and roadside facilities
- Verify the five principal two-sided service areas: Sukheki, Sial Mor, Bhera, Kallar Kahar, Chakri.
- Treat other mapped stops/rest bays separately until their actual facility type and side are verified.
- Check entry/exit ramps, parking layout, fuel pumps, food court, mosque, washrooms, truck parking, and roadside signs against references.

### 4. Visual quality and handling
- First improve Rush's own rendering pipeline: lighting, shadows, reflections, materials, terrain blending, vegetation variety, road markings, draw distance, and level-of-detail.
- Compare STRADA's camera, vehicle handling, suspension, wheel motion, and rendering techniques; port only isolated compatible improvements.
- Preserve stable iPad touch controls and frame rate; use scalable quality settings rather than forcing desktop settings on mobile.

### 5. Vehicles and traffic
- Preserve the existing traffic AI, lane changes, indicators, braking, collisions, police, and Pakistani traffic mix.
- Audit vehicle model quality and licence individually. Replace low-quality or incompatible models only after a safe fallback exists.
- Add requested vehicle models only after source/licence and mobile performance checks.

### 6. Validation and release
- Run available static checks and startup checks; add focused tests for route interpolation, carriageway direction, service-area placement, bridges, signs, and traffic.
- Validate representative locations from Lahore, central Punjab, Chenab/Jhelum crossings, Salt Range/Kallar Kahar, Potohar, and Thalian/Islamabad approach.
- Test desktop and iPad/mobile controls, memory, load time, and frame rate.
- Merge to `main` only after review and a verified playable build.

## First implementation priority

Do not begin with a wholesale STRADA merge. Start with a read-only audit and route/sign/service-area verification. Then make the smallest high-impact visual or handling improvement in an isolated branch, with a before/after validation.
