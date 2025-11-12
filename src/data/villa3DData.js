const villas3DData = [
  {
    id: 101,
    no: "V-101",
    type: "3BHK Duplex",
    orientation: "East",
    area: "168 sq.yds",
    status: "available",
    threeDImage: "../assets/images/villas/Villa-3D-View.jpg", // 🏠 3D image
    layers: [
      {
        name: "Balcony",
        path: "M200 300 L280 300 L280 360 L200 360 Z",
        status: "available",
      },
      {
        name: "Garage",
        path: "M310 400 L400 400 L400 460 L310 460 Z",
        status: "sold",
      },
      {
        name: "Main Hall",
        path: "M500 500 L700 500 L700 700 L500 700 Z",
        status: "available",
      },
    ],
  },
  {
    id: 102,
    no: "V-102",
    type: "4BHK Villa",
    orientation: "North",
    area: "220 sq.yds",
    status: "sold",
    threeDImage: "../assets/images/villas/Villa-3D-View.jpg",
    layers: [
      {
        name: "Living Room",
        path: "M250 200 L450 200 L450 380 L250 380 Z",
        status: "sold",
      },
    ],
  },
];

export default villas3DData;
