# Quick Start Guide - Realistic Camera Component

## 🚀 Get Running in 2 Minutes

### Step 1: Copy Files (30 seconds)

Copy these 3 files to your `src/` folder:
- `AdvancedCameraScene.jsx`
- `CameraScene.jsx` (optional backup)
- `HomePage.jsx`

### Step 2: Update Main App (1 minute)

**In your `src/main.jsx` or `src/App.jsx`:**

```jsx
import HomePage from './HomePage';

function App() {
  return <HomePage />;
}

export default App;
```

### Step 3: Run Your Project (30 seconds)

```bash
npm run dev
```

**That's it!** 🎉

Your new realistic rotating camera should now be live!

---

## 🎨 Quick Customization

### Change Rotation Speed

**In `AdvancedCameraScene.jsx`**, find the export:

```jsx
// Line ~200: Make it faster or slower
export const AdvancedCameraScene = ({ autoRotate = true, rotationSpeed = 0.002 })
//                                                                    ↑
//                                                     Change this number
//                                            0.001 = Very slow
//                                            0.002 = Default (recommended)
//                                            0.005 = Very fast
```

### Change Brand Colors

**In `AdvancedCameraScene.jsx`**, find the shutter button:

```jsx
// Around line 150: Change the orange color
<meshStandardMaterial
  color="#ff5f30"  // Change this to your brand color
  emissive="#ff5f30"
/>
```

**Common brand colors:**
- Orange: `#ff5f30` (current)
- Red: `#ff0000`
- Gold: `#ffd700`
- Blue: `#0066ff`
- Purple: `#9933ff`

### Change Background Gradient

**In `AdvancedCameraScene.jsx`**, find the Canvas:

```jsx
// Around line 190: Modify these colors
style={{
  background: 'linear-gradient(135deg, #0f0f1e 0%, #1a1a3a 25%, #1a2a4a 50%, #16213e 75%, #0f3460 100%)',
}}
```

**Try these gradients:**

Dark & Moody:
```
linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #2d2d2d 100%)
```

Space Vibes:
```
linear-gradient(135deg, #0a0e27 0%, #1a1a4a 50%, #2a1a6a 100%)
```

Warm Sunset:
```
linear-gradient(135deg, #1a0a00 0%, #3a1a0a 50%, #4a2a0a 100%)
```

---

## 🔧 Adjust Lighting

**In `AdvancedCameraScene.jsx`**, find `PremiumLighting`:

```jsx
// Main light - make it brighter/dimmer
<directionalLight
  position={[12, 10, 12]}
  intensity={1.3}  // Change: 0.5 = dim, 1.3 = default, 2.0 = bright
  color="#fff8e7"  // Change color temperature
/>
```

---

## 📱 Mobile Optimization

**In `HomePage.jsx`**, find the mobile camera section:

```jsx
{/* Mobile Camera Display */}
<AdvancedCameraScene 
  autoRotate={true} 
  rotationSpeed={0.003}  // Faster on mobile for impact
/>
```

Change `0.003` to:
- `0.001` = Very slow
- `0.002` = Default desktop speed
- `0.005` = Faster effect

---

## 🎭 Preview Different Variations

Want to see the camera in different scenarios? Try these props:

```jsx
{/* Slow, cinematic rotation */}
<AdvancedCameraScene rotationSpeed={0.0005} />

{/* Fast, dynamic rotation */}
<AdvancedCameraScene rotationSpeed={0.01} />

{/* No rotation (static camera) */}
<AdvancedCameraScene autoRotate={false} />

{/* Medium speed (recommended) */}
<AdvancedCameraScene rotationSpeed={0.002} />
```

---

## 🐛 If Something Goes Wrong

### Camera not showing
- Check browser console (F12 → Console tab)
- Make sure all files are in `src/` folder
- Verify no typos in imports

### Looks different than expected
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+F5)
- Check that all imports are correct

### Performance issues
- Reduce `rotationSpeed` value
- Close other browser tabs
- Check if GPU acceleration is enabled

### Colors not showing
- Verify hex color format: `#RRGGBB`
- Try: `#ff5f30` (correct) vs `ff5f30` (incorrect)

---

## 🎯 Next Level Customizations

### Make Camera Bigger/Smaller

**In `ProfessionalCamera`, change camera body geometry:**

```jsx
{/* Camera Body */}
<mesh position={[0, 0, 0]}>
  <boxGeometry args={[1.4, 1, 0.7]} />
  {/* Change [1.4, 1, 0.7] to:
      [0.7, 0.5, 0.35] = Half size
      [2.8, 2, 1.4] = Double size
  */}
```

### Add Glow Effect

**In `HomePage.jsx`, modify the glow:**

```jsx
{/* Glow effect background */}
<motion.div
  className="absolute w-96 h-96 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-full blur-3xl"
  //                          ↑ Change /20 opacity (0-100)
  //                               /10 = More subtle
  //                               /50 = More intense
/>
```

### Remove Rotating Camera (use static image instead)

**In `HomePage.jsx`, replace:**

```jsx
{/* Old: Camera Scene */}
<AdvancedCameraScene autoRotate={true} rotationSpeed={0.002} />

{/* New: Static image */}
<img 
  src="/your-camera-image.png" 
  alt="Camera" 
  className="w-full h-full object-cover"
/>
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Files copied to `src/` folder
- [ ] `HomePage.jsx` imported in main App
- [ ] Camera appears on homepage
- [ ] Camera rotates smoothly
- [ ] No console errors (F12)
- [ ] Responsive on mobile
- [ ] Colors match your brand

---

## 📊 What You Get

```
✓ Realistic 3D camera model
✓ Smooth 360° rotation
✓ Professional lighting setup
✓ Fully responsive design
✓ Mobile optimized
✓ Performance tuned
✓ Customizable colors
✓ Adjustable speeds
✓ Shadow mapping
✓ Particle effects
```

---

## 💡 Pro Tips

1. **Screenshot the camera** at the perfect angle by pausing rotation
2. **Match rotation speed** to your brand's pace and feel
3. **Use brand colors** throughout for consistency
4. **Test on mobile** to ensure smooth performance
5. **Adjust lighting** based on your studio's aesthetic

---

## 🚀 You're All Set!

Your photography portfolio now has a stunning, professional 360° rotating camera that will impress visitors.

**Enjoy!** 📸

---

**Questions?** Check `IMPLEMENTATION_GUIDE.md` for detailed troubleshooting.
