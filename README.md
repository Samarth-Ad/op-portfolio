# Sunny Seas

A playable, local 3D portfolio for Samarth Ganesh Adsare. React manages the voyage HUD and accessible logbook. React Three Fiber drives a Three.js scene graph with a Blender-built Sunny, five island environments, a reflected ocean and shoreside exhibits.

## Run

Use a current Node.js release supported by Vite. Install with `npm ci`, then run `npm run dev`. For the production version, run `npm run build` and `npm run preview -- --port 4173`. Run route regression tests with `npm test`.

## Voyage

Hold WASD or arrow keys to sail, or use the touch helm. Drag the sea to orbit. Select a destination in the course selector, sea chart, scene, or voyage log. Choose **Go ashore** or press **E** near a landing. The camera moves into the port; click a physical exhibit or use the numbered reading controls. Return to the Sunny to continue sailing. The voyage log also works without WebGL2. Browser-local storage remembers the stories read.

## Components

- `src/scene/World.jsx` owns the Fiber Canvas, camera director, lighting, fog and scene assembly.
- `src/scene/Ocean.jsx` extends the installed Three.js Water shader with geometric swells, multi-scale ripples, live planar reflections, coastal foam and propulsive wake.
- `src/scene/Ship.jsx` loads the local GLB through Drei, with vessel buoyancy, physically based materials and wood-grain detail.
- `src/scene/islandGeometry.js` contains independent Water Seven, Dressrosa, Zunesha, Thriller Bark and Whole Cake Island factories. `Island.jsx` batches their triangles into vertex-colored, shadow-receiving meshes. `Scenery.jsx` adds port signs, waterfalls, trees, cloud banks and distant cliffs.
- `src/scene/HarborExhibits.jsx` places interactive port records beside the landing. `src/ui/HarborStory.jsx` provides their keyboard-readable counterpart.
- `src/voyage/ports.js` contains the harbor exhibits, coordinates, and landing radii. The one page portfolio shares project descriptions with the exhibits through `src/voyage/projectDetails.js`. `navigation.js` implements sailing and docking independently of React or the renderer.

## Ship and asset provenance

`build_ship.py` models the hull, strakes, lion, stern gallery, deck furniture, rigging and sails in Blender. The Python script also paints the linen and original straw-hat emblem onto UV-mapped canvas using NumPy. Run `blender --background --factory-startup --python build_ship.py` in this directory to rebuild `sunny.glb`. Vite copies the resulting model into the production assets. It is approximately 1.1 MB and loads locally.

The island geometry, textures, water normals and sky were authored for this project. Character and place designs are fan interpretations of One Piece. The runtime uses React, Three.js, React Three Fiber, Drei and Lucide icons. Vite generates the dependency license notices in `dist/THIRD-PARTY-LICENSES.md`.


The earlier standalone prototype source remains under `archive/prototype/` for historical reference. The application entry point is now src/main.jsx; Vite bundles only its imported modules.


### Handling and harbor stamps

Thrust builds gradually, the rudder gains authority with speed, and reverse switches its effect. Release power to coast or hold Space (the anchor button on touch) to brake. The hull samples the same swell field as the rendered sea at four points. Island contacts remove inward momentum while retaining motion along shore. Slow at the marked berth and allow the vessel to settle to earn that harbor’s stamp. Reading exhibits directly through the voyage log remains available.

Water Seven has its own city factory in `src/scene/waterSeven.js`. It exports the two inclined canal paths and the cascade paths so the batched stone banks and animated water share the same coordinates. `WaterSevenFalls.jsx` renders the cascades and fountain jets as a single combined ribbon mesh. Its footprint, berth and sea-chart location are set in the port data.

## Preview on a phone

The project runs in WSL, so its private 172.x address is not a phone URL. Connect the phone and Windows computer to the same Wi-Fi, then keep these two terminals open:

1. In WSL, run `npm run dev`.
2. In Windows PowerShell, run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "\\wsl$\Ubuntu-24.04\home\samarth\projects\portfolio\scripts\phone-preview.ps1"`.

The second terminal prints a URL using the computer's current Wi-Fi address, such as `http://192.168.0.103:5173/`. Open that URL on the phone. The bridge forwards HTTP and Vite live reload to WSL. Restart it if the computer's Wi-Fi or WSL address changes. Windows Firewall must allow Node.js on the current network, and some guest or campus Wi-Fi networks isolate devices from each other.

## Contact form and deployment

Copy .env.example to .env for local development and set VITE_WEB3FORMS_ACCESS_KEY to the Web3Forms frontend access key. Local .env files are ignored by Git. The key is included in the browser bundle by Vite, so treat it as public.

For the Git-connected Cloudflare Worker, open Workers & Pages, select the Worker, then go to Settings > Build > Build variables and secrets. Add VITE_WEB3FORMS_ACCESS_KEY with the same value, save, and trigger a new production build. A Worker runtime variable under Settings > Variables and Secrets does not supply Vite's build step. The contact form is submitted directly from the visitor's browser to Web3Forms; no Worker API route is needed.

The resume file ID and derived download and preview links are in src/config/resume.js. The Google Drive file must be shared with visitors who have the link. If Google Drive does not start a direct download, visitors can use the Preview resume link.