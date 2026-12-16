# 3D world pipeline

How the 3D replica of the campus is captured, built and published.

## Requirements

- VR ready.
- Displayable on UM's website.
- Viewable from the app.
- Models do not need precise measurements. They need to be recognisable.

## Decision: build it for the web

The 3D world is a web page built with three.js. One link then works three ways:

1. Embedded in UM's website.
2. Opened from the app.
3. Opened in a VR headset's browser, where a button enters VR.

This avoids maintaining a separate VR app and going through a headset app store.

## Steps

| Step | What happens | Tools |
|------|--------------|-------|
| 1. Capture | Scan rooms and corridors with an iPhone's LiDAR. Photograph exteriors. | Apple RoomPlan, Polycam or a similar scanning app |
| 2. Block out | Bring in building outlines from open map data to get position and scale. | Blender with a map-import add-on such as Blosm or BlenderGIS |
| 3. Model | Clean up scans, build the exterior, apply photo textures. | Blender, optionally driven by an AI agent through Blender MCP |
| 4. Props | Add furniture, lab equipment, trees and similar objects. | AI 3D generators, see below |
| 5. Optimise | Reduce polygon counts and texture sizes so it runs on phones and headsets. Export as glTF. | Blender |
| 6. Publish | Load the models in the web page and test in a browser and a headset. | three.js, react-three-fiber |

## Where AI generation helps and where it does not

AI 3D generators turn a text prompt or a photo into a model. They are good at single objects: a chair, a lab bench, a tree. They do not produce an accurate, recognisable real building. Buildings come from scans and photos.

| Tool | Type | Notes |
|------|------|-------|
| Blender MCP | Open source | Lets an AI agent control Blender directly. |
| Hunyuan3D, TRELLIS | Open models | Could run on the project's own server, matching the self-hosted rule. Not yet tested on its hardware. |
| Higgsfield | Hosted, paid credits | Has a Blender plugin and a connection for Claude. |
| Tripo | Hosted | Has an official MCP server. |

Hosted generators send data to an outside service. Whether the project's "self-hosted models only" rule applies to asset creation, or only to AI features inside the app, is an open question in [DECISIONS.md](DECISIONS.md).

## Scans feed the map too

A LiDAR scan of a floor gives both a 3D model and a floor plan. Capture once and use it twice: the plan goes into the map, the model goes into the 3D world.

## Shared IDs

Every room in the 3D world carries the same place ID as in the map database. That allows, later, tapping a room on the map to see it in 3D, and previewing a route in 3D.

## Staging

1. **POC.** The physics building: exterior and a few key rooms.
2. **Campus shell.** Every building as a simple block, from open map data.
3. **Key buildings.** Detailed exteriors for landmarks.
4. **Interiors.** Faculty by faculty, following the map rollout.

## Budgets

Set these before modelling starts, and check every model against them: a target for total polygons per scene, texture sizes, and download size. Standalone headsets and mid-range phones are the limiting devices.
