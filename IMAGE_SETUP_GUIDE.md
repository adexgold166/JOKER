# 🖼️ JOKER Website - Local Image Setup Guide

All background images and logos have been migrated from Google Drive to **local storage** for better performance and offline reliability.

## 📁 Folder Structure

```
public/
├── images/
│   ├── backgrounds/
│   │   ├── hero.jpg
│   │   ├── story.jpg
│   │   ├── community.jpg (NEW - Your provided image)
│   │   ├── token.jpg
│   │   ├── culture.jpg
│   │   └── final.jpg
│   └── logos/
│       ├── joker-logo.png
│       └── 6minutes-logo.png
```

## 🔗 Download Image URLs

### Background Images

| File Name | Purpose | Original Google Drive ID |
|-----------|---------|------------------------|
| `hero.jpg` | Home landing page background | `11ZtbDcTxeiV4yYpKwturldKacrUtXuFR` |
| `story.jpg` | Story page background | `1I5VGpksMwhjR7yv6aanhZA4s0QYGxP9u` |
| `community.jpg` | Community page background (NEW) | `1HnJEc31O12b6Eqat_JRQR_diGtGb9pv_` |
| `token.jpg` | Token page background | `1LrRryRiiEX5qh7BTmdZanqnBQolInVx4` |
| `culture.jpg` | Culture page background | `1LrRryRiiEX5qh7BTmdZanqnBQolInVx4` |
| `final.jpg` | Final/Closing page background | `1lheDRSMyNHta7MukcAEiCysJPZGxlmXr` |

### Logo Images

| File Name | Purpose | Original Google Drive ID |
|-----------|---------|------------------------|
| `joker-logo.png` | JOKER branding logo | `1X6b9asCL81hfoD8xiTghd0GvCmN5Dkv2` |
| `6minutes-logo.png` | 6Minutes footer logo | `1hJzQPi0grRb-zjqoa4UobPBAjpmJZHrW` |

## 📥 How to Download Images

### Option 1: Using Google Drive Direct Links (Fastest)

For each image, open this URL in your browser and download:
```
https://drive.google.com/uc?export=download&id=<ID>
```

Example for hero image:
```
https://drive.google.com/uc?export=download&id=11ZtbDcTxeiV4yYpKwturldKacrUtXuFR
```

### Option 2: Using Google Drive Web

1. Open https://drive.google.com
2. Search for the file ID
3. Right-click → Download

## 📍 Placement Instructions

1. Download all images from the URLs above
2. Place background images in: `public/images/backgrounds/`
3. Place logo images in: `public/images/logos/`
4. Rename files to match the names in the table above

Example directory structure after placement:
```
C:\Users\PC\OneDrive\Documents\JOKER\public\images\
├── backgrounds\
│   ├── hero.jpg
│   ├── story.jpg
│   ├── community.jpg
│   ├── token.jpg
│   ├── culture.jpg
│   └── final.jpg
└── logos\
    ├── joker-logo.png
    └── 6minutes-logo.png
```

## ✅ Verification

After placing all images:

1. Run `npm run build` to verify the project compiles
2. Run `npm run dev` to test locally at `http://localhost:3000`
3. Check all pages load correctly with images

## 🎯 Benefits of Local Images

✅ No network dependency - works completely offline  
✅ Faster page load times  
✅ No Google Drive rate limiting  
✅ Full control over image optimization  
✅ Suitable for production deployment  

## 🚀 Production Deployment

When deploying to production:
1. All images in `public/` are automatically served as static assets
2. No additional configuration needed
3. Images are cached by browsers automatically
4. No external dependencies required

---

**Note**: The community page now uses your provided Google Drive image. Once you download and place `community.jpg` in the correct folder, the site will be 100% self-contained!
