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
| 1. Capture | Scan rooms and corridors with an iPhone's LiDAR. Photograph exteriors from several angles. | Apple RoomPlan, Polycam or a similar scanning app |
| 2. Block out | Bring in building outlines from open map data to get position and scale. | Blender with a map-import add-on such as Blosm or BlenderGIS |
| 3. Generate | Create models from the photos and scans, and from text prompts for generic objects. | Tripo, Higgsfield |
| 4. Texture and composite | Apply and refine textures, assemble buildings, rooms and props into scenes. | Higgsfield's Blender plugin, Blender |
| 5. Check | Compare every building and room against the reference photos and scans. Fix what does not match. | Blender |
| 6. Optimise | Reduce polygon counts and texture sizes so it runs on phones and headsets. Export as glTF. | Blender |
| 7. Publish | Load the models in the web page and test in a browser and a headset. | three.js, react-three-fiber |

An AI agent can drive steps 2 to 6 through Blender MCP, with the Higgsfield and Tripo connections installed next to it.

## AI tools

Higgsfield and Tripo are the project's chosen tools for modelling, texturing and compositing. Both are hosted services. The project's self-hosted rule covers AI features inside the app and does not apply to asset creation.

| Tool | Role |
|------|------|
| Tripo | Turns text or photos into 3D models. |
| Higgsfield | Generates models, textures, images and composites from inside Blender through its plugin, and has a connection for Claude. |
| Blender MCP | Open source. Lets an AI agent control Blender directly. |

What to expect from generated models:

- They are strongest on single objects: a chair, a lab bench, a tree.
- A generator does not know what a real building looks like. For real buildings and rooms, always start from the project's own photos and scans, never from a text prompt alone.
- Generated geometry is often heavy. Every model goes through the optimise step before it is published.

Hunyuan3D and TRELLIS are open models that could run on the project's own server if a self-hosted option is ever needed. They have not been tested on its hardware.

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
