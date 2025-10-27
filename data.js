var APP_DATA = {
  "scenes": [
    {
      "id": "0-panorama_outdoor",
      "name": "panorama_outdoor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.12347207393844961,
          "pitch": 0.014601160276004777,
          "rotation": 0,
          "target": "2-panorama_int"
        },
        {
          "yaw": 1.1948550228054486,
          "pitch": -0.04772214029905797,
          "rotation": 0,
          "target": "1-garden"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.982087871482726,
          "pitch": -0.6701947528633223,
          "title": "Title",
          "text": "Text"
        }
      ]
    },
    {
      "id": "1-garden",
      "name": "garden",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.9199482884107226,
          "pitch": 0.054506608093912945,
          "rotation": 0,
          "target": "2-panorama_int"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-panorama_int",
      "name": "panorama_int",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.118016592672886,
          "pitch": 0.001017094755432879,
          "rotation": 0,
          "target": "3-panorama_int2"
        },
        {
          "yaw": 1.2674037762803394,
          "pitch": -0.08490853235819174,
          "rotation": 0,
          "target": "0-panorama_outdoor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-panorama_int2",
      "name": "panorama_int2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "2-panorama_int"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
