// ====================================================================
//  YOUR PROJECTS  -  add, edit or delete entries here.
//  Order in this list = order on the website.
//
//  Template (copy, paste, change):
//  {
//    id: "my-project",                    // short, unique, no spaces
//    title: "Project Name",
//    categories: ["Hard Surface"],        // any text; filter buttons are made automatically
//    description: "Short description.",
//    software: ["Blender", "Substance 3D Painter"],
//    images: [ { src: "images/hard-surface/my-render.jpg", caption: "Beauty render" } ],  // first = thumbnail
//    model: "models/my-model.fbx",        // optional 3D model
//    materials: [                         // optional: texture maps per material NAME in the FBX
//      { name: "body", albedo: "textures/body_albedo.png", normal: "textures/body_normal.png",
//        roughness: "textures/body_roughness.png", metalness: "textures/body_metal.png",
//        emissive: "textures/body_emissive.png", opacity: "textures/body_opacity.png",
//        normalIsDirectX: false }         // set true if the normal map looks inverted
//    ],
//    video: "videos/my-turntable.mp4",    // optional turntable video
//    link: "https://..."                  // optional Marmoset Viewer / ArtStation link
//  }
// ====================================================================
window.PROJECTS = [
  {
    "id": "axe",
    "title": "Battle Axe",
    "categories": [
      "Props & Assets",
      "Texturing & Materials"
    ],
    "description": "Stylised fantasy weapon with an emissive core gem, hand-painted metal and wrapped leather grip.",
    "software": [
      "Marmoset Toolbag"
    ],
    "images": [
      {
        "src": "images/props/battle-axe.jpg",
        "caption": "Beauty render"
      }
    ]
  },
  {
    "id": "lambo",
    "title": "Lamborghini Supercar",
    "categories": [
      "Hard Surface"
    ],
    "description": "Hard-surface vehicle model built from clean quad topology, with detailed grilles, wheels and rear diffuser.",
    "software": [
      "Autodesk Maya"
    ],
    "images": [
      {
        "src": "images/hard-surface/lamborghini-beauty.jpg",
        "caption": "Beauty render"
      },
      {
        "src": "images/hard-surface/lamborghini-wireframe.jpg",
        "caption": "Wireframe & viewport breakdown"
      }
    ]
  },
  {
    "id": "cottage",
    "title": "Autumn Cottage Diorama",
    "categories": [
      "Environment Art"
    ],
    "description": "Stylised timber-frame cottage and windmill diorama with foliage and warm night lighting.",
    "software": [
      "Autodesk Maya"
    ],
    "images": [
      {
        "src": "images/environments/autumn-cottage.jpg",
        "caption": "Viewport, lit render & breakdown"
      }
    ]
  },
  {
    "id": "teether",
    "title": "Giraffe & Ocean Teethers",
    "categories": [
      "Props & Assets",
      "Organic"
    ],
    "description": "Soft silicone teether toys with sculpted surface details, shown as beauty render and wireframe.",
    "software": [],
    "images": [
      {
        "src": "images/props/teether-beauty.jpg",
        "caption": "Beauty render"
      },
      {
        "src": "images/props/teether-wireframe.jpg",
        "caption": "Wireframe"
      }
    ]
  },
  {
    "id": "sofa",
    "title": "Corduroy Sectional Sofa",
    "categories": [
      "Props & Assets",
      "Texturing & Materials"
    ],
    "description": "Sectional sofa with storage ottoman and a corduroy fabric material. Open the 3D tab to orbit the model.",
    "software": [],
    "images": [
      {
        "src": "images/props/sofa-beauty.jpg",
        "caption": "Beauty render"
      },
      {
        "src": "images/props/sofa-wireframe.jpg",
        "caption": "Wireframe"
      }
    ],
    "model": "models/sofa.fbx",
    "materials": []
  },
  {
    "id": "police",
    "title": "Police Helmet",
    "categories": [
      "Hard Surface",
      "Texturing & Materials"
    ],
    "description": "Weathered helmet with scratched red paint, worn metal and a badge detail.",
    "software": [],
    "images": [
      {
        "src": "images/texturing/police-helmet.jpg",
        "caption": "Texturing renders"
      }
    ]
  },
  {
    "id": "batman",
    "title": "Armoured Bat Helmet",
    "categories": [
      "Hard Surface",
      "Texturing & Materials"
    ],
    "description": "Battle-damaged helmet with scuffed black paint, blood-red accents and emissive eyes.",
    "software": [
      "Autodesk Maya",
      "ZBrush",
      "Substance 3D Painter"
    ],
    "images": [
      {
        "src": "images/texturing/bat-helmet.jpg",
        "caption": "Texturing renders"
      }
    ]
  },
  {
    "id": "car",
    "title": "CAR",
    "categories": [
      "Hard Surface"
    ],
    "description": "",
    "software": [
      "Autodesk Maya",
      "Blender"
    ],
    "images": [
      {
        "src": "images/hard-surface/car.jpg",
        "caption": "Main render"
      }
    ]
  },
  {
    "id": "axe-3d",
    "title": "AXE 3D",
    "categories": [
      "Props & Assets"
    ],
    "description": "",
    "software": [],
    "images": [],
    "model": "models/axe-3d.fbx",
    "materials": [
      {
        "name": "lambert1",
        "albedo": "textures/axe-3d/lambert1_albedo.png",
        "normal": "textures/axe-3d/lambert1_normal.png",
        "roughness": "textures/axe-3d/lambert1_roughness.png",
        "metalness": "textures/axe-3d/lambert1_metalness.png",
        "emissive": "textures/axe-3d/lambert1_emissive.png"
      }
    ]
  },
  {
    "id": "batman-3d",
    "title": "BATMAN",
    "categories": [
      "Hard Surface"
    ],
    "description": "",
    "software": [
      "Autodesk Maya",
      "Substance 3D Painter"
    ],
    "images": [
      {
        "src": "images/hard-surface/batman-render.jpg",
        "caption": "Main render"
      }
    ],
    "model": "models/batman.fbx",
    "materials": [
      {
        "name": "neck",
        "albedo": "textures/batman/neck_albedo.png",
        "normal": "textures/batman/neck_normal.png",
        "roughness": "textures/batman/neck_roughness.png",
        "metalness": "textures/batman/neck_metalness.png"
      },
      {
        "name": "helmet",
        "albedo": "textures/batman/helmet_albedo.png",
        "normal": "textures/batman/helmet_normal.png",
        "roughness": "textures/batman/helmet_roughness.png",
        "metalness": "textures/batman/helmet_metalness.png"
      },
      {
        "name": "eyes",
        "emissive": "textures/batman/eyes_emissive.png"
      }
    ]
  }
];
