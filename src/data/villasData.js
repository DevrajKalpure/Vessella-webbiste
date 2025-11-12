const villasData = [
   {
    id: 1,
    no: "181",
    orientation: "East",
    area: "165 sq.yds",
    threeDImg: require("../assets/images/Serene-Master-Plan.jpg"),
     path: "M0.518066 72.7114L6.37828 105.52L19.7396 106.457C22.9311 107.061 24.0181 108.025 24.4277 111.144V124.033H30.9912V124.971L93.8127 131.532L99.2041 118.409L87.4837 117.237L109.518 56.5414L103.423 7.56288L31.2256 0.532471L20.9116 23.4985L16.9267 23.0298L12.4729 34.0441L13.4105 34.5128V41.5432L11.7697 42.0119L9.89441 46.4645L10.832 47.8706L0.518066 72.7114Z",
    x: 540,
    y: 787,
    scale: 1,
    layers: [
      {
        name: "Ground Floor", // Appears as the right panel header
        path: "M150 200 L250 200 L250 300 L150 300 Z",
        img: require("../assets/images/Villa-Floor-Layout.jpg"),
        tableTitle: "Ground Floor Specifications", // 👈 appears above list
        table: [
          "Living Room with wide windows",
          "Attached kitchen area",
          "High-quality marble flooring",
          "Garden-facing dining space",
        ],
      },
      {
        name: "First Floor",
        path: "M260 200 L320 200 L320 260 L260 260 Z",
        img: require("../assets/images/Villa-Floor-Layout.jpg"),
        tableTitle: "First Floor Features",
        table: [
          "Master bedroom with balcony",
          "Attached bath with premium fittings",
          "Open terrace area",
        ],
      },
    ],
  },


    {
        id: 2,
        no: "182",
        orientation: "West",
        type: "Standard Villa",
        area: "175 sq.yds",
        status: "available",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M120.518 72.711L130.378 105.52L145.739 106.457C149.931 107.061 151.018 108.025 151.428 111.144V124.033H157.991V124.971L220.812 131.532L226.204 118.409L214.483 117.237L236.518 56.5414L230.423 7.56288L158.225 0.532471L147.911 23.4985L143.927 23.0298L139.473 34.0441L140.41 34.5128V41.5432L138.77 42.0119L136.894 46.4645L137.832 47.8706L120.518 72.711Z",
        x: 520,
        y: 798,
        scale: 1,
        
    },

    {
        id: 3,
        no: "183",
        orientation: "East",
        type: "Premium Villa",
        area: "130 sq.yds",
        status: "available", // or "sold"
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M83.3096 132.033L85.8096 123.533C80.2101 123.638 78.9032 121.323 76.3096 117.533L81.8096 100.033V95.5334L83.3096 92.0334C84.123 79.4012 86.1147 72.3869 92.8096 60.0334L91.3096 6.53345L23.3096 0.533447L16.3096 23.0334L13.3096 23.5334L10.3096 34.0334L10.8096 41.0334L10.3096 42.5334H8.30957L6.80957 47.0334L7.80957 50.0334L0.80957 73.5334L3.80957 107.533H1.30957C8.13242 113.634 11.0474 117.249 12.3096 124.533L32.3096 125.533V127.533L83.3096 132.533",
        x: 733, // move right
        y: 804,  // move down
        scale: 1, // optional scale
    },

    {
        id: 4,
        no: "184",
        orientation: "West",
        type: "Standard Villa",
        area: "190 sq.yds",
        status: "sold",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M0.51709 65.5251L4.01709 86.5251L53.5171 91.5251L57.0171 120.025L65.5171 120.525L67.0171 116.525H70.5171L78.5171 93.5251H81.0171L84.5171 84.5251V78.0251L86.5171 74.0251L92.0171 57.0251V50.5251L95.0171 42.5251L91.0171 5.52509H88.5171L87.5171 7.02509L68.0171 5.52509V3.52509L27.5171 0.525085L20.5171 17.0251H16.5171L13.0171 26.5251L13.5171 34.0251L11.5171 39.0251H10.0171L8.51709 43.0251L9.51709 44.0251L0.51709 65.5251Z",
        x: 590,
        y: 704,
        scale: 1,
    },

    {
        id: 5,
        no: "185",
        orientation: "West",
        type: "Standard Villa",
        area: "190 sq.yds",
        status: "available",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M64.0054 4.03198L23.5054 0.531982L18.0054 17.032H14.0054L11.0054 26.532V35.532L9.50537 39.032H8.00537L6.50537 43.032L7.00537 44.532L0.505371 66.532L2.00537 87.032L60.0054 92.532L62.5054 123.032H68.5054L70.0054 116.532L72.0054 116.032L80.5054 84.032V78.532H83.5054L88.5054 62.032L87.5054 51.532L90.5054 41.032L87.5054 5.53198H85.0054L84.5054 6.53198L64.0054 5.53198V4.03198Z",
        x: 676,
        y: 711,
        scale: 1,
    },
    {
        id: 6,
        no: "186",
        orientation: "West",
        type: "Standard Villa",
        area: "200 sq.yds",
        status: "available",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M62.502 4.53735L21.002 0.537354L16.002 17.5374H13.002L10.002 27.5374L10.502 33.5374L9.00195 40.0374H7.00195L5.50195 43.5374L7.00195 45.5374L0.501953 67.0374L1.00195 86.0374L62.002 91.5374L63.502 122.537H68.502L78.502 85.0374V79.5374L80.002 78.0374L84.002 60.0374L83.002 58.5374L84.502 54.0374H85.502L87.002 43.5374L85.502 6.03735L82.502 5.53735L82.002 7.03735L62.502 6.03735V4.53735Z",
        x: 762,
        y: 719,
        scale: 1,
    },
    {
        id: 7,
        no: "187",
        orientation: "West",
        type: "Standard Villa",
        area: "2000 sq.yds",
        status: "available",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M60.502 4.03223L17.502 0.532227L14.002 13.5322H12.002L8.00195 30.5322V36.0322L5.50195 45.5322H4.00195L2.50195 50.0322L4.00195 51.5322L0.501953 67.0322L2.00195 110.532L16.002 111.032C34.102 95.4632 42.0798 96.2528 50.002 112.032L62.502 113.032C67.2644 107.999 70.5523 106.189 78.002 105.532L83.502 79.0322L86.502 64.5322L87.002 52.5322L89.502 42.5322L89.002 5.53223H86.502L86.002 6.53223L60.502 5.03223V4.03223Z",
        x: 762,
        y: 719,
        scale: 1,
    },
     {
        id: 8,
        no: "200",
        orientation: "West",
        type: "Standard Villa",
        area: "2000 sq.yds",
        status: "available",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M2.61495 130.026L0.614952 139.026L128.115 147.026L132.615 200.526L149.115 123.026L154.615 84.0258V9.02582L29.115 0.525818L21.615 25.5258L17.115 41.0258V52.0258L13.115 66.5258H11.615L9.61495 72.5258L11.615 75.0258L2.61495 111.026V130.026Z",
        x: 975,
        y: 545,
        scale: 0.5,
    },
        {
        id: 9,
        no: "200",
        orientation: "West",
        type: "Standard Villa",
        area: "2000 sq.yds",
        status: "sold",
        img: require("../assets/images/Serene-Master-Plan.jpg"),
        path: "M2.61495 130.026L0.614952 139.026L128.115 147.026L132.615 200.526L149.115 123.026L154.615 84.0258V9.02582L29.115 0.525818L21.615 25.5258L17.115 41.0258V52.0258L13.115 66.5258H11.615L9.61495 72.5258L11.615 75.0258L2.61495 111.026V130.026Z",
        x: 897,
        y: 541,
        scale: 0.5,
    },





];




export default villasData;

