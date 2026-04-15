# Realistic 360° Rotating Camera Components

## Overview

This package includes three new React components for your Narenveda Photography portfolio:

1. **AdvancedCameraScene.jsx** - Premium professional camera model with 360° rotation
2. **CameraScene.jsx** - Simplified camera model (alternative)
3. **HomePage.jsx** - Full-featured home page integrating the camera scene

## Features

### AdvancedCameraScene Component

✨ **Realistic Camera Model**
- Detailed DSLR camera geometry
- Professional lens assembly with glass elements
- Textured grip and body materials
- Metallic accents and shutter button

🔄 **360° Rotation**
- Smooth continuous rotation animation
- Customizable rotation speed
- Optimized performance

💡 **Professional Lighting**
- Key light with shadows
- Fill light for soft illumination
- Rim light for depth and separation
- Bounce light and ambient lighting
- HDR-like lighting setup

🎨 **Visual Polish**
- Gradient background (space-inspired)
- Smooth motion animations
- Responsive sizing
- Shadow map support
- Anti-aliasing enabled

## Installation & Setup

### Step 1: Replace your main App component

In your `src/main.jsx` or `src/App.jsx`:

```jsx
import HomePage from './HomePage';

function App() {
  return <HomePage />;
}

export default App;
```

### Step 2: Place component files in your project

Copy the three JSX files to your `src/` directory:

```
src/
├── HomePage.jsx
├── AdvancedCameraScene.jsx
├── CameraScene.jsx (optional)
└── main.jsx
```

### Step 3: Ensure dependencies are installed

Your `package.json` already has the required packages:

```bash
npm install
```

Required packages (already in your package.json):
- `react@^19.0.0`
- `react-dom@^19.0.0`
- `three@^0.183.2`
- `@react-three/fiber@^9.5.0`
- `@react-three/drei@^10.7.7`
- `framer-motion@^12.0.0`

## Component Props

### AdvancedCameraScene

```jsx
<AdvancedCameraScene 
  autoRotate={true}      // Enable/disable automatic rotation
  rotationSpeed={0.002}  // Rotation speed (radians per frame)
/>
```

**Props:**
- `autoRotate` (boolean) - Default: `true` - Enable camera rotation
- `rotationSpeed` (number) - Default: `0.002` - Speed of rotation in radians

### ProfessionalCamera (Internal)

The camera component automatically handles:
- 360° rotation animation
- Vertical bobbing motion
- Responsive positioning
- Shadow casting

## Customization Guide

### Change Rotation Speed

```jsx
// Slower rotation
<AdvancedCameraScene rotationSpeed={0.0008} />

// Faster rotation
<AdvancedCameraScene rotationSpeed={0.005} />
```

### Modify Background Gradient

In `AdvancedCameraScene.jsx`, find the Canvas component:

```jsx
<Canvas
  style={{
    background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a3a 25%, #1a2a4a 50%, #16213e 75%, #0f3460 100%)',
  }}
>
```

### Change Camera Colors

Modify material colors in `ProfessionalCamera`:

```jsx
// Camera body color
<meshStandardMaterial
  color="#1a1a1a"  // Change this hex value
  metalness={0.7}
  roughness={0.3}
/>
```

### Adjust Lighting

In `PremiumLighting()` component:

```jsx
{/* Main Key Light */}
<directionalLight
  position={[12, 10, 12]}    // Light position
  intensity={1.3}             // Light strength
  color="#fff8e7"             // Light color
/>
```

### Change Shutter Button Color

```jsx
{/* Shutter button */}
<mesh position={[0.65, 0.35, -0.35]}>
  <cylinderGeometry args={[0.1, 0.1, 0.08, 32]} />
  <meshStandardMaterial
    color="#ff5f30"  // Your brand color
    emissive="#ff5f30"
  />
</mesh>
```

## Performance Optimization

### For Mobile Devices

In `HomePage.jsx`, adjust the mobile camera rotation:

```jsx
<AdvancedCameraScene 
  autoRotate={true} 
  rotationSpeed={0.003}  // Slightly faster on mobile for visual impact
/>
```

### Reduce Shadow Quality (if needed)

In `AdvancedCameraScene.jsx`:

```jsx
gl={{
  antialias: true,
  alpha: true,
  pixelRatio: Math.min(window.devicePixelRatio, 1.5),  // Reduce pixel ratio
  shadowMap: { enabled: true, type: THREE.PCFShadowShadowMap },
}}
```

### Optimize Canvas Size

```jsx
<Canvas
  camera={{ position: [0, 0.5, 6], fov: 45 }}
  gl={{
    // ... other settings
    preserveDrawingBuffer: false,  // Better performance
  }}
>
```

## Browser Support

- Modern browsers with WebGL support
- Chrome/Chromium: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 15+)
- Edge: ✅ Full support

## Troubleshooting

### Camera not showing

1. Check that `three`, `@react-three/fiber`, and `framer-motion` are installed
2. Verify the component imports are correct
3. Check browser console for errors

### Low performance on mobile

1. Reduce `pixelRatio` in Canvas settings
2. Lower `rotationSpeed` value
3. Disable shadows on mobile with conditional rendering:

```jsx
<Canvas
  gl={{
    shadowMap: { enabled: window.innerWidth > 768 }
  }}
>
```

### Camera rotation not smooth

1. Increase `rotationSpeed` value
2. Ensure Frame Rate is adequate (60 FPS)
3. Check for performance issues in browser DevTools

### Lighting looks too dark/bright

Adjust `intensity` values in `PremiumLighting()`:

```jsx
<directionalLight intensity={1.3} />  // Increase for brighter
<directionalLight intensity={0.7} />  // Decrease for darker
```

## Advanced Customization

### Add Animations on Interaction

```jsx
const [isHovered, setIsHovered] = useState(false);

<div 
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
>
  <AdvancedCameraScene 
    rotationSpeed={isHovered ? 0.004 : 0.002}
  />
</div>
```

### Create Multiple Camera Models

```jsx
// Create variations for different sections
export const CameraVariant1 = () => (
  <AdvancedCameraScene rotationSpeed={0.001} />
);

export const CameraVariant2 = () => (
  <AdvancedCameraScene rotationSpeed={0.005} />
);
```

### Add Click Animation

In HomePage.jsx, add to the camera container:

```jsx
const handleCameraClick = () => {
  // Trigger animation, show modal, etc.
  console.log('Camera clicked!');
};

<motion.div
  onClick={handleCameraClick}
  className="cursor-pointer"
>
  <AdvancedCameraScene />
</motion.div>
```

## File Structure

```
HomePage.jsx
├── Navigation Bar
├── Hero Section (with text on left)
├── Camera Scene Display
├── Features Grid
├── CTA Section
└── Floating Particles Effect

AdvancedCameraScene.jsx
├── ProfessionalCamera Component
│   ├── Camera Body
│   ├── Lens Assembly
│   ├── Viewfinder
│   ├── Controls (Shutter, Dials)
│   └── Grips & Details
├── PremiumLighting Setup
└── Helper Functions (Textures)

CameraScene.jsx (Alternative - simpler version)
├── RotatingCameraModel
└── Basic Lighting
```

## Integration with Existing Code

### Integrate with existing header/navigation

Replace the navigation section in HomePage.jsx with your existing navbar component:

```jsx
import YourExistingNav from './components/YourExistingNav';

const HomePage = () => {
  return (
    <div className="min-h-screen w-full">
      <YourExistingNav />
      {/* Rest of HomePage */}
    </div>
  );
};
```

### Use with your existing styles

The components use Tailwind CSS classes. If you're using a different CSS system:

```jsx
// Convert Tailwind to your CSS
<div className="min-h-screen w-full">
// becomes
<div style={{ minHeight: '100vh', width: '100%' }}>
```

### Integrate with your routing

If using React Router:

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';

<Routes>
  <Route path="/" element={<HomePage />} />
  {/* Other routes */}
</Routes>
```

## Performance Tips

1. **Lazy load the Canvas**
   ```jsx
   const AdvancedCameraScene = lazy(() => import('./AdvancedCameraScene'));
   ```

2. **Use Intersection Observer** to only render when visible
3. **Implement frame rate limiting** for mobile
4. **Cache textures** for multiple camera instances
5. **Use WebGL 2.0** for better performance

## Next Steps

1. Copy the three files to your `src/` directory
2. Update your main App component to use `HomePage`
3. Customize colors and styling to match your brand
4. Test on different devices
5. Deploy and enjoy!

## Support

For issues or questions:
- Check the browser console for error messages
- Verify all dependencies are installed
- Test in a modern browser
- Check WebGL support with: `gl.getParameter(gl.VERSION)`

---

**Last Updated:** April 2026
**Version:** 1.0
**Compatibility:** React 19+, Three.js 0.183+
