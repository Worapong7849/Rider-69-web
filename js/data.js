const products = [
  {
    id: "forza350",

    name: "New Forza350",

    price: "185,340 THB",

    banner: "/img/forza350/Banner-forza.jpg",

    image: "/img/forza350/Forza350-MATTE-BOULEVARD.png",

    description: "Premium automatic scooter with powerful engine.",

    colors: [
      {
        name: "MATTE BOULEVARD",
        image: "/img/forza350/Forza350-MATTE-BOULEVARD.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-black to-red-500 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },

      {
        name: "SOLAR RED",
        image: "/img/forza350/Forza350-SOLAR-_RED_.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-red-600 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },

      {
        name: "STORMY GREY",
        image: "/img/forza350/Forza350-STORMY-_GREY_.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gray-400 border-4 border-zinc-300 shadow-lg hover:scale-110 transition duration-300",
      },

      {
        name: "ECLIPSE BLACK",
        image: "/img/forza350/Forza350-ECLIPSE-_BLACK_.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-black border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
    ],
    specs: {
      engine:
        "329.6 cc Liquid-cooled, 4-stroke, 4-valve SOHC single cylinder (eSP+)",
      power: "29.2 hp @ 7,500 rpm",
      torque: "31.9 Nm @ 5,250 rpm",
      FuelSystem: "PGM-FI electronic fuel injection",
      transmission: "CVT automatic",
      fuelCapacity: "11.5 liters",
      weight: "182 kg",
    },
  },
  {
    id: "pcx160",
    name: "New PCX160 2025",
    price: "96,000 THB",
    banner: "/img/pcx160/Banner-pcx160.jpg",
    image: "/img/pcx160/PCX160-Amber-Blaze.png",
    description: "Compact and efficient scooter for urban commuting.",
    colors: [
      {
        name: "Amber Blaze",
        image: "/img/pcx160/PCX160-Amber-Blaze.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-red-500 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "White Blaze",
        image: "/img/pcx160/PCX160-White-Blaze.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-white to-gray-300 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "PEARL SMOKY GRAY",
        image: "/img/pcx160/PCX160-PEARL_SMOKY-GRAY.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-gray-400 to-gray-600 border-4 border-zinc-300 shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "VICTORY BLUE",
        image: "/img/pcx160/PCX160-VICTORY-BLUE.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "MATT GUN POWDER BLACK",
        image: "/img/pcx160/PCX160-MATT-GUN-POWDER-BLACK.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-gray-800 to-black border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "Matt RED",
        image: "/img/pcx160/PCX160-Matt-RED.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-red-800 to-red-900 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "INNOVATE BLUE",
        image: "/img/pcx160/PCX160-INNOVATE-BLUE.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-gray-700 to-blue-900 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
    ],
    specs: {
      engine:
        "156.9 cc Liquid-cooled, 4-stroke, 4-valve SOHC single cylinder (eSP+)",
      power: "15.8 hp @ 8,500 rpm",
      torque: "15.0 Nm @ 6,500 rpm",
      FuelSystem: "PGM-FI electronic fuel injection",
      transmission: "CVT automatic",
      fuelCapacity: "8.1 liters",
      weight: "133 kg",
    },
  },
  {
    id: "cb150r",
    name: "CB150R (2021)",
    price: "start 102,960 THB",
    banner: "/img/cb150r/CB150R-2021-Banner.jpg",
    image: "/img/cb150r/CB150R__2021.png",
    description:
      "ดีไซน์ Neo Sport Cafe พร้อมช่วงล่าง Upside Down และเบรก ABS ควบคุมมั่นใจทุกเส้นทาง",
    colors: [
      {
        name: "Candy Rosy Red",
        image: "/img/cb150r/CB150R-2021-Candy-Rosy-Red.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-black to-red-500 border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "Asteroid Black Metallic",
        image: "/img/cb150r/CB150R-2021-Asteroid-Black-Metallic.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-black to-black border-4 border-white shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "pearl horizon white",
        image: "/img/cb150r/CB150R-2023-pearl-horizon-white.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-white to-black border-4 border-zinc-300 shadow-lg hover:scale-110 transition duration-300",
      },
      {
        name: "Gunpowder Black Metallic",
        image: "/img/cb150r/CB150R-2021-Gunpowder-Black-Metallic.png",
        buttonClass:
          "color-btn w-12 h-12 rounded-full bg-gradient-to-r from-gray-800 to-gray-900 border-4 border-zinc-300 shadow-lg hover:scale-110 transition duration-300",
      },
    ],
    specs: {
      engine: "149 cc Liquid-cooled, 4-stroke, 4-valve SOHC single cylinder ",
      power: "17.1 hp @ 9,000 rpm",
      torque: "13.7 Nm @ 7,000 rpm",
      FuelSystem: "PGM-FI electronic fuel injection",
      transmission: "6-speed manual wet clutch",
      fuelCapacity: "8.5 liters",
      weight: "126 kg",
    },
  },
];
