export const data = {
  models: {
    Sofa: {
      // The lods array length and thresholds array length should be same 
      lods: [
        { level: 0, modelPath: "/models/Sofa-LOD-0.glb" },
        // Add 50 more later — no change needed in React code
      ],
      thresholds: [100], // Should be in increasing order
      // scale: [2,2,2],
      // position:[3,3,3],
      // rotation:[0,-90,0],
      sofaMeshCategories: {
        ["Sofa Fabric"]: ["Support", "Backrsupport001", "Seat001", "Seat", "Backrest001", "Armrest", "Backrest", "Armrest001", "Backrsupport"],
        ["Leg Fabric"]: ["leg001", "leg004", "leg003", "leg", "leg002", "leg005"],
        ["Cushion1 Fabric"]: ["Pillow"],
        ["Cushion2 Fabric"]: ["Pillow002"],
        ["Cushion3 Fabric"]: ["Pillow001"],
        ["Towel Fabric"]: ["Towel"]
      },
      materialsLods: [

        /* Sofa_Base */
        {
          id: "3",
          materialName: "Premium Leather",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/SofaBaseMaterial1/LOD-0/Base_Color.png",
              normalPath: "/textures/SofaBaseMaterial1/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Sofa Fabric"],
            materialImagePath: "/images/LightGray.avif",
          },
          materialThresholds: [100]
        },
        {
          id: "4",
          materialName: "Red Velvet",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/SofaBaseMaterial2/LOD-0/Base_Color.png",
              normalPath: "/textures/SofaBaseMaterial2/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Sofa Fabric"],
            materialImagePath: "/images/Red.jpg",
          },
          materialThresholds: [100]
        },
        {
          id: "5",
          materialName: "Memory Cloud",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/SofaBaseMaterial3/LOD-0/Base_Color.png",
              normalPath: "/textures/SofaBaseMaterial3/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Sofa Fabric"],
            materialImagePath: "/images/Green.png",
          },
          materialThresholds: [100]
        },

        /* Towel */
        {
          id: "15",
          materialName: "Premium Leather",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/TowelMaterial1/LOD-0/Base_Color.png",
              normalPath: "/textures/TowelMaterial1/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Towel Fabric"],
            materialImagePath: "/images/LightGray.avif",
          },
          materialThresholds: [100]
        },
        {
          id: "16",
          materialName: "Red Velvet",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/TowelMaterial2/LOD-0/Base_Color.png",
              normalPath: "/textures/TowelMaterial2/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Towel Fabric"],
            materialImagePath: "/images/Red.jpg",
          },
          materialThresholds: [100]
        },
        {
          id: "17",
          materialName: "Memory Cloud",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/TowelMaterial3/LOD-0/Base_Color.png",
              normalPath: "/textures/TowelMaterial3/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Towel Fabric"],
            materialImagePath: "/images/Green.png",
          },
          materialThresholds: [100]
        },

        /* Cushion 1 */
        {
          id: "0",
          materialName: "Premium Leather",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow1Material1/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow1Material1/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion1 Fabric"],
            materialImagePath: "/images/LightGray.avif",
          },
          materialThresholds: [100]
        },
        {
          id: "1",
          materialName: "Red Velvet",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow1Material2/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow1Material2/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion1 Fabric"],
            materialImagePath: "/images/Red.jpg",
          },
          materialThresholds: [100]
        },
        {
          id: "2",
          materialName: "Memory Cloud",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow1Material3/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow1Material3/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion1 Fabric"],
            materialImagePath: "/images/Green.png",
          },
          materialThresholds: [100]
        },


        /* Cushion 2 */
        {
          id: "12",
          materialName: "Premium Leather",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow3Material1/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow3Material1/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion2 Fabric"],
            materialImagePath: "/images/LightGray.avif",
          },
          materialThresholds: [100]
        },
        {
          id: "13",
          materialName: "Red Velvet",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow3Material2/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow3Material2/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion2 Fabric"],
            materialImagePath: "/images/Red.jpg",
          },
          materialThresholds: [100]
        },
        {
          id: "14",
          materialName: "Memory Cloud",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow3Material3/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow3Material3/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion2 Fabric"],
            materialImagePath: "/images/Green.png",
          },
          materialThresholds: [100]
        },

        /* Cushion 3 */
        {
          id: "9",
          materialName: "Premium Leather",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow2Material1/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow2Material1/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion3 Fabric"],
            materialImagePath: "/images/LightGray.avif",
          },
          materialThresholds: [100]
        },
        {
          id: "10",
          materialName: "Red Velvet",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow2Material2/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow2Material2/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion3 Fabric"],
            materialImagePath: "/images/Red.jpg",
          },
          materialThresholds: [100]
        },
        {
          id: "11",
          materialName: "Memory Cloud",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/Pillow2Material3/LOD-0/Base_Color.png",
              normalPath: "/textures/Pillow2Material3/LOD-0/Normal.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Cushion3 Fabric"],
            materialImagePath: "/images/Green.png",
          },
          materialThresholds: [100]
        },

        /* Legs */
        {
          id: "6",
          materialName: "Royal Steel",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/LegMaterial1/LOD-0/Base_Color.png",
              roughnessPath: "/textures/LegMaterial1/LOD-0/Roughness.png",
              metallicPath: "/textures/LegMaterial1/LOD-0/Metallic.png",
              aoPath: "/textures/ao.png"
            },
          },
          materialUsingCategories: {
            categoriesNames: ["Leg Fabric"],
            materialImagePath: "/images/Black.jfif",
          },
          materialThresholds: [100]
        },
        {
          id: "7",
          materialName: "Wooden Classic",
          materialTexturePaths: {
            "LOD-0": {
              baseColorPath: "/textures/LegMaterial2/LOD-0/Base_Color.png",
              roughnessPath: "/textures/LegMaterial2/LOD-0/Roughness.png",
              metallicPath: "/textures/LegMaterial2/LOD-0/Metallic.png",
              aoPath: "/textures/ao.png"
            }
          },
          materialUsingCategories: {
            categoriesNames: ["Leg Fabric"],
            materialImagePath: "/images/Brown.jpg",
          },
          materialThresholds: [100]
        },


      ],
    },
    Floor: {
      nickName: "FloorModel",
      modelPath: "/models/Floor2.glb",
      // position: [-7,-1.5,7],
      scale: [1.67, 1.67, 1.67],
    },
  },

  camera: {
    position: [-1, 1, 2],
    minDistance: 0.4,
    maxDistance: 5,
    minPolarAngle: Math.PI / 4,
    maxPolarAngle: Math.PI / 2.1,
  },

  measurementConfig: {
    // Example mesh: Right Armrest
    Armrest: {
      show: ["height", "depth"], // show
      gap: { width: 0, height: 0.05, depth: 0.15 },
      offset: {
        width: { x: 0, y: 0.1, z: 0.45 },
        height: { x: -0.12, y: 0, z: -0.4 },
        depth: { x: -0.12, y: 0.2, z: 0 },
      },
      extraOffsetLabel: {
        width: { x: 0, y: 0.05, z: 0 },
        // height: { x: 0, y:0, z: 0 },
        // depth: { x: 0, y: 0 , z:0 },
      }
    },

    // Example mesh: Back Support (only width & height)
    Support: {
      show: ["width",],
      gap: { width: 0.15 },
      offset: {
        width: { x: 0, y: 0, z: 0.6 },
      },
      extraOffsetLabel: {
        // width: { x:0, y:0, z: 0 },
        // height: { x: 0, y:0, z: 0 },
        // depth: { x: 0, y: 0 , z:0 },
      }
    },
    Seat001: {
      show: ["width",],
      gap: { width: 0.15, },
      offset: {
        width: { x: 0, y: 0, z: 0.5 },
      },
      extraOffsetLabel: {
        // width: { x:0, y:0, z: 0 },
        // height: { x: 0, y:0, z: 0 },
        // depth: { x: 0, y: 0 , z:0 },
      }
    },
    Pillow001: {
      show: ["width",],
      gap: { width: 0, },
      offset: {
        width: { x: 0, y: -0.13, z: 0.16 },
      },
      extraOffsetLabel: {
        width: { x: 0, y: 0.03, z: 0.04 },
        // height: { x: 0, y:0, z: 0 },
        // depth: { x: 0, y: 0 , z:0 },
      }
    }

    // Add more meshes here...
  },

  meshClickConfig: [
    {
      meshName: "Pillow001",
      nameToDisplay: "Pillow1",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 0.7,
        y: 0.8,
        z: 0.7
      },
      lookAt: {
        x: 1.3,
        y: -0.3,
        z: -2.9
      }

    },
    {
      meshName: "Pillow",
      nameToDisplay: "Pillow0",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -0.9,
        y: 1.1,
        z: 0.8
      },
      lookAt: {
        x: -0.6,
        y: -0.1,
        z: -0.9
      }
    },
    {
      meshName: "Pillow002",
      nameToDisplay: "Pillow2",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -0.3,
        y: 1.1,
        z: 0.9
      },
      lookAt: {
        x: -0.6,
        y: -0.1,
        z: -0.5
      }
    },
    {
      meshName: "Towel",
      nameToDisplay: "Towel",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 0.0,
        y: 1.1,
        z: 1.1
      },
      lookAt: {
        x: 0.2,
        y: 0.5,
        z: 0.2
      }
    },
    {
      meshName: "Armrest",
      nameToDisplay: "Armrest",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -2.2,
        y: 0.6,
        z: 0.0
      },
      lookAt: {
        x: -0.9,
        y: 0.2,
        z: 0.0
      }
    },
    {
      meshName: "Armrest001",
      nameToDisplay: "Armrest1",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 2.3,
        y: 0.5,
        z: 0.0
      },
      lookAt: {
        x: 0.9,
        y: 0.2,
        z: 0.0
      }
    },
    {
      meshName: "Backrsupport",
      nameToDisplay: "BackSupport",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -0.3,
        y: 0.5,
        z: -1.8
      },
      lookAt: {
        x: -0.4,
        y: 0.2,
        z: 0.0
      }
    },
    {
      meshName: "Backrsupport001",
      nameToDisplay: "Backsupoort1",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 0.6,
        y: 0.6,
        z: -1.5
      },
      lookAt: {
        x: 0.5,
        y: 0.3,
        z: 0.1
      }
    },
    {
      meshName: "Seat",
      nameToDisplay: "Seat0",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -0.6,
        y: 1.3,
        z: 1.2
      },
      lookAt: {
        x: -0.5,
        y: 0.3,
        z: 0.1
      }
    },
    {
      meshName: "Seat001",
      nameToDisplay: "Seat1",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 0.4,
        y: 1.1,
        z: 1.2
      },
      lookAt: {
        x: 0.4,
        y: 0.3,
        z: 0.1
      }
    },
    {
      meshName: "Backrest001",
      nameToDisplay: "Backrest1",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 0.4,
        y: 1.5,
        z: 0.9
      },
      lookAt: {
        x: 0.4,
        y: 0.7,
        z: 0.1
      }
    },
    {
      meshName: "Backrest",
      nameToDisplay: "Backrest0",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -0.5,
        y: 1.2,
        z: 0.8
      },
      lookAt: {
        x: -0.6,
        y: 0.7,
        z: -0.3
      }
    },
    {
      meshName: "leg",
      nameToDisplay: "Leg0",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -1.9,
        y: 0.3,
        z: 0.5
      },
      lookAt: {
        x: 0.1,
        y: -0.9,
        z: -0.3
      }
    },
    {
      meshName: "leg001",
      nameToDisplay: "Leg1",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -1.9,
        y: 0.3,
        z: 0.5
      },
      lookAt: {
        x: 0.1,
        y: -0.9,
        z: -0.3
      }
    },
    {
      meshName: "leg002",
      nameToDisplay: "Leg2",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: -1.9,
        y: 0.3,
        z: 0.5
      },
      lookAt: {
        x: 0.1,
        y: -0.9,
        z: -0.3
      }
    },
    {
      meshName: "leg003",
      nameToDisplay: "Leg3",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 1.6,
        y: 0.3,
        z: 0.5
      },
      lookAt: {
        x: 0.4,
        y: -0.6,
        z: -0.3
      }
    },
    {
      meshName: "leg004",
      nameToDisplay: "Leg4",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 1.6,
        y: 0.3,
        z: 0.5
      },
      lookAt: {
        x: 0.4,
        y: -0.6,
        z: -0.3
      }
    },
    {
      meshName: "leg005",
      nameToDisplay: "Leg5",
      dimensions: "100  X  20  X  30",
      camPos: {
        x: 1.6,
        y: 0.3,
        z: 0.5
      },
      lookAt: {
        x: 0.4,
        y: -0.6,
        z: -0.3
      }
    },
  ]
};


