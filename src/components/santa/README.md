# LaughingSanta

`src/components/LaughingSanta.jsx` exports the React component. Keep its sibling `santa/` directory intact when copying it to another project. The files here include the scene, model geometry, face, motion, festive effects and a transparent 640 × 704 WebP fallback.

## Run this project

From the project root, use the locked dependencies.

```sh
npm ci
npm run dev
```

To verify a production build, run `npm run build`.

## Add it to another React 18 project

This project uses React and React DOM 18.3.1 with Tailwind CSS 3.4.6. Install the same 3D dependencies in an existing React 18 and Tailwind project.

```sh
npm install --save-exact three@0.174.0 @react-three/fiber@8.18.0 @react-three/drei@9.122.0
```

Tailwind should scan `./src/**/*.{js,jsx}`. All layout utilities are in the JSX. The host project's stylesheet should include the usual Tailwind directives.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Import the component inside a file in `src/`.

```jsx
import LaughingSanta from './components/LaughingSanta'

export default function HolidayMascot() {
  return <LaughingSanta size={280} />
}
```

Omit `size` for 280 CSS pixels. The requested width is capped at the container width. The height follows the original 10∶11 aspect ratio. The existing site uses `size={160}` and a 96 px wrapper on mobile. Its fixed wrapper lifts Santa above the WhatsApp greeting below 420 px.

## Interaction and rendering

- Move the pointer near Santa to guide his eyes and head. Drag sideways to rotate. Release to let him turn back. Vertical page scrolling and pinch zoom remain available.
- Click, tap, or focus Santa and press Enter or Space to trigger the three laugh beats and wave. The component also greets periodically while visible.
- With reduced motion enabled, the character stays still. Activation briefly shows a smiling pose. Offscreen and background tabs pause continuous drawing.
- The scene loads on first visibility. WebGL 2 renders a transparent canvas with antialiasing, filmic tone mapping, a procedural reflection map, soft shadows and a capped pixel ratio. The built-in spring integrator runs inside the Fiber frame loop.
- The character, surface textures, lighting and extruded letters are generated locally. No GLB, external fonts, HDR files or network asset services are needed. Keep `santa.webp` beside `Scene.jsx` for initial loading, unavailable WebGL and context loss.
