# 🎨 Visual Customization Reference Guide

## Color Customization

### Brand Colors Quick Reference

```jsx
// In AdvancedCameraScene.jsx, find the shutter button:
<meshStandardMaterial color="#ff5f30" />  // Current: Orange
```

#### Popular Brand Colors to Use

**Warm Palette** (Professional Photography)
```
#ff5f30  - Current Orange (Energetic, Modern)
#d64a6b  - Rose/Magenta (Artistic, Premium)
#c0723d  - Copper (Warm, Professional)
#e74c3c  - Red (Bold, Dynamic)
#f39c12  - Gold (Luxury, Elegant)
```

**Cool Palette** (Modern, Tech-forward)
```
#3498db  - Sky Blue (Calm, Professional)
#2c3e50  - Deep Blue (Sophisticated)
#1abc9c  - Turquoise (Fresh, Modern)
#9b59b6  - Purple (Creative, Premium)
#e91e63  - Pink (Bold, Contemporary)
```

**Dark Palette** (Luxury, Minimal)
```
#000000  - Pure Black (Minimalist)
#1a1a1a  - Near Black (Current body color)
#2d3436  - Charcoal (Professional)
#34495e  - Dark Slate (Corporate)
#2c3e50  - Dark Blue-Grey (Modern)
```

### How to Change Shutter Button Color

**File:** `AdvancedCameraScene.jsx`  
**Location:** Around line 150-160

```jsx
{/* Shutter button - Prominent feature */}
<mesh position={[0.65, 0.35, -0.35]}>
  <cylinderGeometry args={[0.1, 0.1, 0.08, 32]} />
  <meshStandardMaterial
    color="#ff5f30"        // ← CHANGE THIS (main color)
    emissive="#ff5f30"     // ← ALSO CHANGE THIS (glow color)
    emissiveIntensity={0.2}
  />
</mesh>
```

**Example variations:**

```jsx
// Professional Red
color="#e74c3c"
emissive="#e74c3c"

// Gold Accent
color="#f39c12"
emissive="#f39c12"

// Purple Premium
color="#9b59b6"
emissive="#9b59b6"

// Blue Minimalist
color="#3498db"
emissive="#3498db"
```

---

## Background Gradient Customization

### Current Background
**File:** `AdvancedCameraScene.jsx`  
**Location:** Around line 188-195

```jsx
<Canvas
  style={{
    background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a3a 25%, #1a2a4a 50%, #16213e 75%, #0f3460 100%)',
  }}
>
```

### Ready-to-Use Gradients

**Dark Space (Current - Recommended)**
```
linear-gradient(135deg, #0f0f1e 0%, #1a1a3a 25%, #1a2a4a 50%, #16213e 75%, #0f3460 100%)
```

**Deep Black to Dark Blue**
```
linear-gradient(135deg, #000000 0%, #0a0a1a 50%, #0a1a3a 100%)
```

**Charcoal & Navy**
```
linear-gradient(135deg, #1a1a1a 0%, #2d2d4a 50%, #3a3a5a 100%)
```

**Warm Studio**
```
linear-gradient(135deg, #2a1a0a 0%, #3a2a1a 50%, #4a3a2a 100%)
```

**Purple Luxury**
```
linear-gradient(135deg, #1a0a2a 0%, #2a1a4a 50%, #3a2a5a 100%)
```

**Cyan Modern**
```
linear-gradient(135deg, #0a1a2a 0%, #0a2a4a 50%, #0a3a5a 100%)
```

**Red Accent**
```
linear-gradient(135deg, #1a0a0a 0%, #2a1a1a 50%, #3a2a2a 100%)
```

**Gold Luxury**
```
linear-gradient(135deg, #2a1a00 0%, #3a2a00 50%, #4a3a00 100%)
```

---

## Lighting Customization

### Current Lighting Setup
**File:** `AdvancedCameraScene.jsx`  
**Location:** `PremiumLighting()` function (around line 85-115)

```jsx
{/* Main Key Light - Slightly warm */}
<directionalLight
  position={[12, 10, 12]}     // Position
  intensity={1.3}              // Brightness
  color="#fff8e7"              // Warm white
/>
```

### Intensity Levels

```jsx
// Very Dim (Cinematic, Dark)
intensity={0.3}

// Soft (Natural, Gentle)
intensity={0.7}

// Normal (Current, Well-lit)
intensity={1.3}

// Bright (Studio, Professional)
intensity={2.0}

// Very Bright (Harsh, High contrast)
intensity={3.0}
```

### Color Temperature Options

**Warm (Golden hour)**
```jsx
color="#fff8e7"  // Current - Warm
color="#ffe4b5"  // More golden
color="#ffd89b"  // Even warmer
```

**Neutral (Daylight)**
```jsx
color="#ffffff"  // Pure white
color="#f5f5f5"  // Soft white
```

**Cool (Blue hour)**
```jsx
color="#e0e8ff"  // Cool blue
color="#b0d4ff"  // More blue
color="#a0c4ff"  // Very cool
```

### Full Lighting Examples

**Cinematic Dark (Film Look)**
```jsx
{/* Main light */}
<directionalLight position={[12, 10, 12]} intensity={0.8} color="#fff8e7" />
{/* Fill light */}
<directionalLight position={[-10, 8, -10]} intensity={0.4} color="#e0e8ff" />
{/* Rim light */}
<pointLight position={[0, 6, -20]} intensity={0.6} color="#b0d4ff" />
```

**Studio Professional (Current)**
```jsx
{/* Main light */}
<directionalLight position={[12, 10, 12]} intensity={1.3} color="#fff8e7" />
{/* Fill light */}
<directionalLight position={[-10, 8, -10]} intensity={0.7} color="#e0e8ff" />
{/* Rim light */}
<pointLight position={[0, 6, -20]} intensity={0.9} color="#b0d4ff" />
```

**Bright & Clean (Commercial)**
```jsx
{/* Main light */}
<directionalLight position={[12, 10, 12]} intensity={2.0} color="#ffffff" />
{/* Fill light */}
<directionalLight position={[-10, 8, -10]} intensity={1.2} color="#e0e0e0" />
{/* Rim light */}
<pointLight position={[0, 6, -20]} intensity={1.5} color="#ffffff" />
```

---

## Size & Scale Customization

### Camera Body Size

**File:** `AdvancedCameraScene.jsx`  
**Location:** Around line 143

```jsx
{/* Camera Body */}
<mesh position={[0, 0, 0]}>
  <boxGeometry args={[1.4, 1, 0.7]} />
  {/*              [width, height, depth] */}
```

**Size variations:**
```jsx
// Extra Small (1/4 size)
args={[0.35, 0.25, 0.175]}

// Small (1/2 size)
args={[0.7, 0.5, 0.35]}

// Current (Full size)
args={[1.4, 1, 0.7]}

// Large (1.5x)
args={[2.1, 1.5, 1.05]}

// Extra Large (2x)
args={[2.8, 2, 1.4]}
```

### Lens Size

**Location:** Around line 160

```jsx
{/* Main Lens Assembly */}
<group position={[0, 0.05, 0.4]}>
  <mesh>
    <cylinderGeometry args={[0.42, 0.42, 0.5, 64]} />
    {/*              [radius, radius, height, segments] */}
```

**Variations:**
```jsx
// Smaller lens
args={[0.25, 0.25, 0.3, 64]}

// Current
args={[0.42, 0.42, 0.5, 64]}

// Larger lens
args={[0.6, 0.6, 0.7, 64]}

// Telephoto lens (longer)
args={[0.42, 0.42, 0.8, 64]}
```

---

## Animation Speed Customization

### Rotation Speed

**File:** `HomePage.jsx` or directly use component

```jsx
{/* Very Slow - Cinematic */}
<AdvancedCameraScene rotationSpeed={0.0005} />

{/* Slow - Professional */}
<AdvancedCameraScene rotationSpeed={0.001} />

{/* Medium-Slow - Recommended */}
<AdvancedCameraScene rotationSpeed={0.002} />

{/* Medium - Energetic */}
<AdvancedCameraScene rotationSpeed={0.003} />

{/* Fast - Dynamic */}
<AdvancedCameraScene rotationSpeed={0.005} />

{/* Very Fast - Attention grabbing */}
<AdvancedCameraScene rotationSpeed={0.01} />
```

### Bobbing Motion

**File:** `AdvancedCameraScene.jsx`  
**Location:** In `useFrame` hook (around line 25)

```jsx
// Current bobbing
cameraModelRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.3;
                                                           ↑          ↑
                                                      speed       amplitude
```

**Variations:**
```jsx
// No bobbing
cameraModelRef.current.position.y = 0;

// Subtle bobbing
cameraModelRef.current.position.y = Math.sin(Date.now() * 0.0005) * 0.1;

// Current (good balance)
cameraModelRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.3;

// Exaggerated bobbing
cameraModelRef.current.position.y = Math.sin(Date.now() * 0.002) * 0.6;
```

---

## Camera Position Customization

**File:** `AdvancedCameraScene.jsx`  
**Location:** In Canvas element (around line 195)

```jsx
<Canvas
  camera={{ 
    position: [0, 0.5, 6],  // [x, y, z] coordinates
    fov: 45                 // field of view (wider = more zoom out)
  }}
>
```

**Position variations:**
```jsx
// Close up (more zoom)
camera={{ position: [0, 0.5, 4], fov: 45 }}

// Current (good default)
camera={{ position: [0, 0.5, 6], fov: 45 }}

// Far away (more room)
camera={{ position: [0, 0.5, 8], fov: 45 }}

// Higher view angle
camera={{ position: [0, 2, 6], fov: 45 }}

// Lower view angle
camera={{ position: [0, -1, 6], fov: 45 }}

// Side view (angled)
camera={{ position: [5, 1, 5], fov: 45 }}
```

**FOV variations:**
```jsx
// Wide angle (more zoomed out)
fov: 60

// Current (good framing)
fov: 45

// Telephoto (more zoomed in)
fov: 30

// Extreme wide
fov: 75
```

---

## Material Customization

### Camera Body Material

**File:** `AdvancedCameraScene.jsx`  
**Location:** Around line 145

```jsx
<meshStandardMaterial
  color="#1a1a1a"      // Darkness
  metalness={0.7}      // 0-1 (how reflective)
  roughness={0.3}      // 0-1 (how shiny/matte)
/>
```

**Material variations:**

```jsx
// Matte finish (professional)
color="#0a0a0a"
metalness={0.4}
roughness={0.7}

// Glossy finish (premium)
color="#1a1a1a"
metalness={0.9}
roughness={0.1}

// Current (realistic)
color="#1a1a1a"
metalness={0.7}
roughness={0.3}

// Rugged finish
color="#2a2a2a"
metalness={0.5}
roughness={0.8}
```

---

## Quick Copy-Paste Solutions

### Change Everything at Once

**Brand: Purple Luxury**
```jsx
// Shutter button color
color="#9b59b6"
emissive="#9b59b6"

// Background
background: 'linear-gradient(135deg, #1a0a2a 0%, #2a1a4a 50%, #3a2a5a 100%)'

// Rotation speed
rotationSpeed={0.0015}

// Main light
intensity={1.1}
color="#f5e6ff"
```

**Brand: Gold Professional**
```jsx
// Shutter button color
color="#f39c12"
emissive="#f39c12"

// Background
background: 'linear-gradient(135deg, #2a1a00 0%, #3a2a00 50%, #4a3a00 100%)'

// Rotation speed
rotationSpeed={0.002}

// Main light
intensity={1.4}
color="#ffd89b"
```

**Brand: Cool Blue Modern**
```jsx
// Shutter button color
color="#3498db"
emissive="#3498db"

// Background
background: 'linear-gradient(135deg, #0a1a2a 0%, #0a2a4a 50%, #0a3a5a 100%)'

// Rotation speed
rotationSpeed={0.003}

// Main light
intensity={1.2}
color="#e0f2ff"
```

---

## Testing Your Changes

After modifying, follow this workflow:

1. **Save file** (Ctrl+S)
2. **Check development server** (should hot-reload)
3. **View changes** in browser
4. **Take screenshot** when it looks perfect
5. **Note the settings** for your brand guidelines

---

## Troubleshooting Visual Issues

| Issue | Solution |
|-------|----------|
| Too dark | Increase `intensity` in lighting |
| Too bright | Decrease `intensity` in lighting |
| Wrong color | Clear browser cache (Ctrl+Shift+Delete) |
| Not rotating | Check `rotationSpeed` is > 0 |
| Camera too small | Increase size in `boxGeometry args` |
| Colors washed out | Adjust `metalness` and `roughness` |

---

## Export Your Perfect Look

Once you find the perfect customization:

1. Screenshot the camera at the perfect angle
2. Note all your color hex codes
3. Document rotation speed
4. Save background gradient
5. Store lighting settings

This becomes your brand's visual identity! 📸✨

---

**Happy Customizing!** 🎨
