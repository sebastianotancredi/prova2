class InteractivePeriodicTable {
    constructor() {
        this.elements = this.initializeElements();
        this.currentFilter = 'all';
        this.quizMode = false;
        this.revealedElements = new Set();
        
        this.initializeDOMElements();
        this.bindEvents();
        this.renderPeriodicTable();
    }

    initializeElements() {
        // Database completo dei 118 elementi
        return [
            // Periodo 1
            { number: 1, symbol: 'H', name: 'Idrogeno', mass: 1.008, category: 'nonmetal', period: 1, group: 1, row: 1, col: 1, 
              melt: -259.16, boil: -252.87, density: 0.08988, electronConfig: '1s¹', electronegativity: 2.20 },
            { number: 2, symbol: 'He', name: 'Elio', mass: 4.003, category: 'noble-gas', period: 1, group: 18, row: 1, col: 18, 
              melt: -272.20, boil: -268.93, density: 0.1786, electronConfig: '1s²', electronegativity: null },
            
            // Periodo 2
            { number: 3, symbol: 'Li', name: 'Litio', mass: 6.94, category: 'alkali-metal', period: 2, group: 1, row: 2, col: 1, 
              melt: 180.50, boil: 1342, density: 0.534, electronConfig: '[He] 2s¹', electronegativity: 0.98 },
            { number: 4, symbol: 'Be', name: 'Berillio', mass: 9.012, category: 'alkaline-earth-metal', period: 2, group: 2, row: 2, col: 2, 
              melt: 1287, boil: 2468, density: 1.85, electronConfig: '[He] 2s²', electronegativity: 1.57 },
            { number: 5, symbol: 'B', name: 'Boro', mass: 10.81, category: 'metalloid', period: 2, group: 13, row: 2, col: 13, 
              melt: 2075, boil: 4000, density: 2.37, electronConfig: '[He] 2s² 2p¹', electronegativity: 2.04 },
            { number: 6, symbol: 'C', name: 'Carbonio', mass: 12.01, category: 'nonmetal', period: 2, group: 14, row: 2, col: 14, 
              melt: 3550, boil: 4027, density: 2.267, electronConfig: '[He] 2s² 2p²', electronegativity: 2.55 },
            { number: 7, symbol: 'N', name: 'Azoto', mass: 14.01, category: 'nonmetal', period: 2, group: 15, row: 2, col: 15, 
              melt: -210.00, boil: -195.79, density: 1.251, electronConfig: '[He] 2s² 2p³', electronegativity: 3.04 },
            { number: 8, symbol: 'O', name: 'Ossigeno', mass: 16.00, category: 'nonmetal', period: 2, group: 16, row: 2, col: 16, 
              melt: -218.79, boil: -182.95, density: 1.429, electronConfig: '[He] 2s² 2p⁴', electronegativity: 3.44 },
            { number: 9, symbol: 'F', name: 'Fluoro', mass: 19.00, category: 'halogen', period: 2, group: 17, row: 2, col: 17, 
              melt: -219.67, boil: -188.11, density: 1.696, electronConfig: '[He] 2s² 2p⁵', electronegativity: 3.98 },
            { number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, category: 'noble-gas', period: 2, group: 18, row: 2, col: 18, 
              melt: -248.59, boil: -246.08, density: 0.9002, electronConfig: '[He] 2s² 2p⁶', electronegativity: null },

            // Periodo 3
            { number: 11, symbol: 'Na', name: 'Sodio', mass: 22.99, category: 'alkali-metal', period: 3, group: 1, row: 3, col: 1, 
              melt: 97.794, boil: 883, density: 0.971, electronConfig: '[Ne] 3s¹', electronegativity: 0.93 },
            { number: 12, symbol: 'Mg', name: 'Magnesio', mass: 24.31, category: 'alkaline-earth-metal', period: 3, group: 2, row: 3, col: 2, 
              melt: 650, boil: 1090, density: 1.738, electronConfig: '[Ne] 3s²', electronegativity: 1.31 },
            { number: 13, symbol: 'Al', name: 'Alluminio', mass: 26.98, category: 'post-transition-metal', period: 3, group: 13, row: 3, col: 13, 
              melt: 660.32, boil: 2519, density: 2.70, electronConfig: '[Ne] 3s² 3p¹', electronegativity: 1.61 },
            { number: 14, symbol: 'Si', name: 'Silicio', mass: 28.09, category: 'metalloid', period: 3, group: 14, row: 3, col: 14, 
              melt: 1414, boil: 3265, density: 2.3296, electronConfig: '[Ne] 3s² 3p²', electronegativity: 1.90 },
            { number: 15, symbol: 'P', name: 'Fosforo', mass: 30.97, category: 'nonmetal', period: 3, group: 15, row: 3, col: 15, 
              melt: 44.15, boil: 280.5, density: 1.823, electronConfig: '[Ne] 3s² 3p³', electronegativity: 2.19 },
            { number: 16, symbol: 'S', name: 'Zolfo', mass: 32.07, category: 'nonmetal', period: 3, group: 16, row: 3, col: 16, 
              melt: 115.21, boil: 444.61, density: 2.067, electronConfig: '[Ne] 3s² 3p⁴', electronegativity: 2.58 },
            { number: 17, symbol: 'Cl', name: 'Cloro', mass: 35.45, category: 'halogen', period: 3, group: 17, row: 3, col: 17, 
              melt: -101.5, boil: -34.04, density: 3.2, electronConfig: '[Ne] 3s² 3p⁵', electronegativity: 3.16 },
            { number: 18, symbol: 'Ar', name: 'Argon', mass: 39.95, category: 'noble-gas', period: 3, group: 18, row: 3, col: 18, 
              melt: -189.35, boil: -185.85, density: 1.784, electronConfig: '[Ne] 3s² 3p⁶', electronegativity: null },

            // Periodo 4
            { number: 19, symbol: 'K', name: 'Potassio', mass: 39.10, category: 'alkali-metal', period: 4, group: 1, row: 4, col: 1, 
              melt: 63.5, boil: 759, density: 0.89, electronConfig: '[Ar] 4s¹', electronegativity: 0.82 },
            { number: 20, symbol: 'Ca', name: 'Calcio', mass: 40.08, category: 'alkaline-earth-metal', period: 4, group: 2, row: 4, col: 2, 
              melt: 842, boil: 1484, density: 1.54, electronConfig: '[Ar] 4s²', electronegativity: 1.00 },
            { number: 21, symbol: 'Sc', name: 'Scandio', mass: 44.96, category: 'transition-metal', period: 4, group: 3, row: 4, col: 3, 
              melt: 1541, boil: 2836, density: 2.99, electronConfig: '[Ar] 3d¹ 4s²', electronegativity: 1.36 },
            { number: 22, symbol: 'Ti', name: 'Titanio', mass: 47.87, category: 'transition-metal', period: 4, group: 4, row: 4, col: 4, 
              melt: 1668, boil: 3287, density: 4.506, electronConfig: '[Ar] 3d² 4s²', electronegativity: 1.54 },
            { number: 23, symbol: 'V', name: 'Vanadio', mass: 50.94, category: 'transition-metal', period: 4, group: 5, row: 4, col: 5, 
              melt: 1910, boil: 3407, density: 6.11, electronConfig: '[Ar] 3d³ 4s²', electronegativity: 1.63 },
            { number: 24, symbol: 'Cr', name: 'Cromo', mass: 51.996, category: 'transition-metal', period: 4, group: 6, row: 4, col: 6, 
              melt: 1907, boil: 2671, density: 7.15, electronConfig: '[Ar] 3d⁵ 4s¹', electronegativity: 1.66 },
            { number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.94, category: 'transition-metal', period: 4, group: 7, row: 4, col: 7, 
              melt: 1246, boil: 2061, density: 7.44, electronConfig: '[Ar] 3d⁵ 4s²', electronegativity: 1.55 },
            { number: 26, symbol: 'Fe', name: 'Ferro', mass: 55.85, category: 'transition-metal', period: 4, group: 8, row: 4, col: 8, 
              melt: 1538, boil: 2861, density: 7.874, electronConfig: '[Ar] 3d⁶ 4s²', electronegativity: 1.83 },
            { number: 27, symbol: 'Co', name: 'Cobalto', mass: 58.93, category: 'transition-metal', period: 4, group: 9, row: 4, col: 9, 
              melt: 1495, boil: 2927, density: 8.86, electronConfig: '[Ar] 3d⁷ 4s²', electronegativity: 1.88 },
            { number: 28, symbol: 'Ni', name: 'Nichel', mass: 58.69, category: 'transition-metal', period: 4, group: 10, row: 4, col: 10, 
              melt: 1455, boil: 2913, density: 8.912, electronConfig: '[Ar] 3d⁸ 4s²', electronegativity: 1.91 },
            { number: 29, symbol: 'Cu', name: 'Rame', mass: 63.55, category: 'transition-metal', period: 4, group: 11, row: 4, col: 11, 
              melt: 1084.62, boil: 2562, density: 8.933, electronConfig: '[Ar] 3d¹⁰ 4s¹', electronegativity: 1.90 },
            { number: 30, symbol: 'Zn', name: 'Zinco', mass: 65.38, category: 'transition-metal', period: 4, group: 12, row: 4, col: 12, 
              melt: 419.53, boil: 907, density: 7.134, electronConfig: '[Ar] 3d¹⁰ 4s²', electronegativity: 1.65 },
            { number: 31, symbol: 'Ga', name: 'Gallio', mass: 69.72, category: 'post-transition-metal', period: 4, group: 13, row: 4, col: 13, 
              melt: 29.76, boil: 2204, density: 5.907, electronConfig: '[Ar] 3d¹⁰ 4s² 4p¹', electronegativity: 1.81 },
            { number: 32, symbol: 'Ge', name: 'Germanio', mass: 72.63, category: 'metalloid', period: 4, group: 14, row: 4, col: 14, 
              melt: 938.25, boil: 2833, density: 5.323, electronConfig: '[Ar] 3d¹⁰ 4s² 4p²', electronegativity: 2.01 },
            { number: 33, symbol: 'As', name: 'Arsenico', mass: 74.92, category: 'metalloid', period: 4, group: 15, row: 4, col: 15, 
              melt: 817, boil: 614, density: 5.776, electronConfig: '[Ar] 3d¹⁰ 4s² 4p³', electronegativity: 2.18 },
            { number: 34, symbol: 'Se', name: 'Selenio', mass: 78.97, category: 'nonmetal', period: 4, group: 16, row: 4, col: 16, 
              melt: 221, boil: 685, density: 4.809, electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁴', electronegativity: 2.55 },
            { number: 35, symbol: 'Br', name: 'Bromo', mass: 79.90, category: 'halogen', period: 4, group: 17, row: 4, col: 17, 
              melt: -7.2, boil: 58.8, density: 3.122, electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁵', electronegativity: 2.96 },
            { number: 36, symbol: 'Kr', name: 'Kripton', mass: 83.80, category: 'noble-gas', period: 4, group: 18, row: 4, col: 18, 
              melt: -157.36, boil: -153.22, density: 3.733, electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁶', electronegativity: 3.00 },

            // Periodo 5
            { number: 37, symbol: 'Rb', name: 'Rubidio', mass: 85.47, category: 'alkali-metal', period: 5, group: 1, row: 5, col: 1, 
              melt: 39.30, boil: 688, density: 1.532, electronConfig: '[Kr] 5s¹', electronegativity: 0.82 },
            { number: 38, symbol: 'Sr', name: 'Stronzio', mass: 87.62, category: 'alkaline-earth-metal', period: 5, group: 2, row: 5, col: 2, 
              melt: 777, boil: 1382, density: 2.64, electronConfig: '[Kr] 5s²', electronegativity: 0.95 },
            { number: 39, symbol: 'Y', name: 'Ittrio', mass: 88.91, category: 'transition-metal', period: 5, group: 3, row: 5, col: 3, 
              melt: 1526, boil: 3345, density: 4.469, electronConfig: '[Kr] 4d¹ 5s²', electronegativity: 1.22 },
            { number: 40, symbol: 'Zr', name: 'Zirconio', mass: 91.22, category: 'transition-metal', period: 5, group: 4, row: 5, col: 4, 
              melt: 1855, boil: 4409, density: 6.506, electronConfig: '[Kr] 4d² 5s²', electronegativity: 1.33 },
            { number: 41, symbol: 'Nb', name: 'Niobio', mass: 92.91, category: 'transition-metal', period: 5, group: 5, row: 5, col: 5, 
              melt: 2477, boil: 4744, density: 8.57, electronConfig: '[Kr] 4d⁴ 5s¹', electronegativity: 1.6 },
            { number: 42, symbol: 'Mo', name: 'Molibdeno', mass: 95.95, category: 'transition-metal', period: 5, group: 6, row: 5, col: 6, 
              melt: 2623, boil: 4639, density: 10.22, electronConfig: '[Kr] 4d⁵ 5s¹', electronegativity: 2.16 },
            { number: 43, symbol: 'Tc', name: 'Tecnezio', mass: 98, category: 'transition-metal', period: 5, group: 7, row: 5, col: 7, 
              melt: 2157, boil: 4265, density: 11.5, electronConfig: '[Kr] 4d⁵ 5s²', electronegativity: 1.9 },
            { number: 44, symbol: 'Ru', name: 'Rutenio', mass: 101.07, category: 'transition-metal', period: 5, group: 8, row: 5, col: 8, 
              melt: 2334, boil: 4150, density: 12.37, electronConfig: '[Kr] 4d⁷ 5s¹', electronegativity: 2.2 },
            { number: 45, symbol: 'Rh', name: 'Rodio', mass: 102.91, category: 'transition-metal', period: 5, group: 9, row: 5, col: 9, 
              melt: 1964, boil: 3695, density: 12.41, electronConfig: '[Kr] 4d⁸ 5s¹', electronegativity: 2.28 },
            { number: 46, symbol: 'Pd', name: 'Palladio', mass: 106.42, category: 'transition-metal', period: 5, group: 10, row: 5, col: 10, 
              melt: 1554.9, boil: 2963, density: 12.02, electronConfig: '[Kr] 4d¹⁰', electronegativity: 2.20 },
            { number: 47, symbol: 'Ag', name: 'Argento', mass: 107.87, category: 'transition-metal', period: 5, group: 11, row: 5, col: 11, 
              melt: 961.78, boil: 2162, density: 10.501, electronConfig: '[Kr] 4d¹⁰ 5s¹', electronegativity: 1.93 },
            { number: 48, symbol: 'Cd', name: 'Cadmio', mass: 112.41, category: 'transition-metal', period: 5, group: 12, row: 5, col: 12, 
              melt: 321.07, boil: 767, density: 8.69, electronConfig: '[Kr] 4d¹⁰ 5s²', electronegativity: 1.69 },
            { number: 49, symbol: 'In', name: 'Indio', mass: 114.82, category: 'post-transition-metal', period: 5, group: 13, row: 5, col: 13, 
              melt: 156.60, boil: 2072, density: 7.31, electronConfig: '[Kr] 4d¹⁰ 5s² 5p¹', electronegativity: 1.78 },
            { number: 50, symbol: 'Sn', name: 'Stagno', mass: 118.71, category: 'post-transition-metal', period: 5, group: 14, row: 5, col: 14, 
              melt: 231.93, boil: 2602, density: 7.287, electronConfig: '[Kr] 4d¹⁰ 5s² 5p²', electronegativity: 1.96 },
            { number: 51, symbol: 'Sb', name: 'Antimonio', mass: 121.76, category: 'metalloid', period: 5, group: 15, row: 5, col: 15, 
              melt: 630.63, boil: 1587, density: 6.685, electronConfig: '[Kr] 4d¹⁰ 5s² 5p³', electronegativity: 2.05 },
            { number: 52, symbol: 'Te', name: 'Tellurio', mass: 127.60, category: 'metalloid', period: 5, group: 16, row: 5, col: 16, 
              melt: 449.51, boil: 988, density: 6.232, electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁴', electronegativity: 2.1 },
            { number: 53, symbol: 'I', name: 'Iodio', mass: 126.90, category: 'halogen', period: 5, group: 17, row: 5, col: 17, 
              melt: 113.7, boil: 184.4, density: 4.93, electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁵', electronegativity: 2.66 },
            { number: 54, symbol: 'Xe', name: 'Xeno', mass: 131.29, category: 'noble-gas', period: 5, group: 18, row: 5, col: 18, 
              melt: -111.75, boil: -108.09, density: 5.887, electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁶', electronegativity: 2.6 },

            // Periodo 6
            { number: 55, symbol: 'Cs', name: 'Cesio', mass: 132.91, category: 'alkali-metal', period: 6, group: 1, row: 6, col: 1, 
              melt: 28.44, boil: 671, density: 1.873, electronConfig: '[Xe] 6s¹', electronegativity: 0.79 },
            { number: 56, symbol: 'Ba', name: 'Bario', mass: 137.33, category: 'alkaline-earth-metal', period: 6, group: 2, row: 6, col: 2, 
              melt: 727, boil: 1897, density: 3.594, electronConfig: '[Xe] 6s²', electronegativity: 0.89 },
            { number: 57, symbol: 'La', name: 'Lantanio', mass: 138.91, category: 'lanthanide', period: 6, group: 3, row: 6, col: 3, 
              melt: 920, boil: 3464, density: 6.145, electronConfig: '[Xe] 5d¹ 6s²', electronegativity: 1.10 },
            { number: 58, symbol: 'Ce', name: 'Cerio', mass: 140.12, category: 'lanthanide', period: 6, group: 3, row: 8, col: 4, 
              melt: 798, boil: 3443, density: 6.77, electronConfig: '[Xe] 4f¹ 5d¹ 6s²', electronegativity: 1.12 },
            { number: 59, symbol: 'Pr', name: 'Praseodimio', mass: 140.91, category: 'lanthanide', period: 6, group: 3, row: 8, col: 5, 
              melt: 931, boil: 3520, density: 6.773, electronConfig: '[Xe] 4f³ 6s²', electronegativity: 1.13 },
            { number: 60, symbol: 'Nd', name: 'Neodimio', mass: 144.24, category: 'lanthanide', period: 6, group: 3, row: 8, col: 6, 
              melt: 1021, boil: 3074, density: 7.007, electronConfig: '[Xe] 4f⁴ 6s²', electronegativity: 1.14 },
            { number: 61, symbol: 'Pm', name: 'Promezio', mass: 145, category: 'lanthanide', period: 6, group: 3, row: 8, col: 7, 
              melt: 1042, boil: 3000, density: 7.26, electronConfig: '[Xe] 4f⁵ 6s²', electronegativity: null },
            { number: 62, symbol: 'Sm', name: 'Samario', mass: 150.36, category: 'lanthanide', period: 6, group: 3, row: 8, col: 8, 
              melt: 1072, boil: 1794, density: 7.52, electronConfig: '[Xe] 4f⁶ 6s²', electronegativity: 1.17 },
            { number: 63, symbol: 'Eu', name: 'Europio', mass: 151.96, category: 'lanthanide', period: 6, group: 3, row: 8, col: 9, 
              melt: 822, boil: 1529, density: 5.243, electronConfig: '[Xe] 4f⁷ 6s²', electronegativity: null },
            { number: 64, symbol: 'Gd', name: 'Gadolinio', mass: 157.25, category: 'lanthanide', period: 6, group: 3, row: 8, col: 10, 
              melt: 1313, boil: 3273, density: 7.895, electronConfig: '[Xe] 4f⁷ 5d¹ 6s²', electronegativity: 1.20 },
            { number: 65, symbol: 'Tb', name: 'Terbio', mass: 158.93, category: 'lanthanide', period: 6, group: 3, row: 8, col: 11, 
              melt: 1356, boil: 3230, density: 8.229, electronConfig: '[Xe] 4f⁹ 6s²', electronegativity: null },
            { number: 66, symbol: 'Dy', name: 'Disprosio', mass: 162.50, category: 'lanthanide', period: 6, group: 3, row: 8, col: 12, 
              melt: 1412, boil: 2567, density: 8.55, electronConfig: '[Xe] 4f¹⁰ 6s²', electronegativity: 1.22 },
            { number: 67, symbol: 'Ho', name: 'Olmio', mass: 164.93, category: 'lanthanide', period: 6, group: 3, row: 8, col: 13, 
              melt: 1474, boil: 2700, density: 8.795, electronConfig: '[Xe] 4f¹¹ 6s²', electronegativity: 1.23 },
            { number: 68, symbol: 'Er', name: 'Erbio', mass: 167.26, category: 'lanthanide', period: 6, group: 3, row: 8, col: 14, 
              melt: 1529, boil: 2868, density: 9.066, electronConfig: '[Xe] 4f¹² 6s²', electronegativity: 1.24 },
            { number: 69, symbol: 'Tm', name: 'Tulio', mass: 168.93, category: 'lanthanide', period: 6, group: 3, row: 8, col: 15, 
              melt: 1545, boil: 1950, density: 9.321, electronConfig: '[Xe] 4f¹³ 6s²', electronegativity: 1.25 },
            { number: 70, symbol: 'Yb', name: 'Itterbio', mass: 173.05, category: 'lanthanide', period: 6, group: 3, row: 8, col: 16, 
              melt: 824, boil: 1196, density: 6.965, electronConfig: '[Xe] 4f¹⁴ 6s²', electronegativity: null },
            { number: 71, symbol: 'Lu', name: 'Lutezio', mass: 174.97, category: 'lanthanide', period: 6, group: 3, row: 8, col: 17, 
              melt: 1663, boil: 3402, density: 9.84, electronConfig: '[Xe] 4f¹⁴ 5d¹ 6s²', electronegativity: 1.27 },
            { number: 72, symbol: 'Hf', name: 'Afnio', mass: 178.49, category: 'transition-metal', period: 6, group: 4, row: 6, col: 4, 
              melt: 2233, boil: 4603, density: 13.31, electronConfig: '[Xe] 4f¹⁴ 5d² 6s²', electronegativity: 1.3 },
            { number: 73, symbol: 'Ta', name: 'Tantalio', mass: 180.95, category: 'transition-metal', period: 6, group: 5, row: 6, col: 5, 
              melt: 3017, boil: 5458, density: 16.654, electronConfig: '[Xe] 4f¹⁴ 5d³ 6s²', electronegativity: 1.5 },
            { number: 74, symbol: 'W', name: 'Tungsteno', mass: 183.84, category: 'transition-metal', period: 6, group: 6, row: 6, col: 6, 
              melt: 3414, boil: 5555, density: 19.25, electronConfig: '[Xe] 4f¹⁴ 5d⁴ 6s²', electronegativity: 2.36 },
            { number: 75, symbol: 'Re', name: 'Renio', mass: 186.21, category: 'transition-metal', period: 6, group: 7, row: 6, col: 7, 
              melt: 3185, boil: 5596, density: 21.02, electronConfig: '[Xe] 4f¹⁴ 5d⁵ 6s²', electronegativity: 1.9 },
            { number: 76, symbol: 'Os', name: 'Osmio', mass: 190.23, category: 'transition-metal', period: 6, group: 8, row: 6, col: 8, 
              melt: 3033, boil: 5012, density: 22.61, electronConfig: '[Xe] 4f¹⁴ 5d⁶ 6s²', electronegativity: 2.2 },
            { number: 77, symbol: 'Ir', name: 'Iridio', mass: 192.22, category: 'transition-metal', period: 6, group: 9, row: 6, col: 9, 
              melt: 2466, boil: 4428, density: 22.56, electronConfig: '[Xe] 4f¹⁴ 5d⁷ 6s²', electronegativity: 2.20 },
            { number: 78, symbol: 'Pt', name: 'Platino', mass: 195.08, category: 'transition-metal', period: 6, group: 10, row: 6, col: 10, 
              melt: 1768.2, boil: 3825, density: 21.46, electronConfig: '[Xe] 4f¹⁴ 5d⁹ 6s¹', electronegativity: 2.28 },
            { number: 79, symbol: 'Au', name: 'Oro', mass: 196.97, category: 'transition-metal', period: 6, group: 11, row: 6, col: 11, 
              melt: 1064.18, boil: 2856, density: 19.282, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', electronegativity: 2.54 },
            { number: 80, symbol: 'Hg', name: 'Mercurio', mass: 200.59, category: 'transition-metal', period: 6, group: 12, row: 6, col: 12, 
              melt: -38.83, boil: 356.73, density: 13.533, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s²', electronegativity: 2.00 },
            { number: 81, symbol: 'Tl', name: 'Tallio', mass: 204.38, category: 'post-transition-metal', period: 6, group: 13, row: 6, col: 13, 
              melt: 304, boil: 1473, density: 11.85, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', electronegativity: 1.62 },
            { number: 82, symbol: 'Pb', name: 'Piombo', mass: 207.2, category: 'post-transition-metal', period: 6, group: 14, row: 6, col: 14, 
              melt: 327.46, boil: 1749, density: 11.342, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', electronegativity: 1.87 },
            { number: 83, symbol: 'Bi', name: 'Bismuto', mass: 208.98, category: 'post-transition-metal', period: 6, group: 15, row: 6, col: 15, 
              melt: 271.40, boil: 1564, density: 9.807, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', electronegativity: 2.02 },
            { number: 84, symbol: 'Po', name: 'Polonio', mass: 209, category: 'post-transition-metal', period: 6, group: 16, row: 6, col: 16, 
              melt: 254, boil: 962, density: 9.32, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', electronegativity: 2.0 },
            { number: 85, symbol: 'At', name: 'Astato', mass: 210, category: 'halogen', period: 6, group: 17, row: 6, col: 17, 
              melt: 302, boil: 337, density: 7, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', electronegativity: 2.2 },
            { number: 86, symbol: 'Rn', name: 'Radon', mass: 222, category: 'noble-gas', period: 6, group: 18, row: 6, col: 18, 
              melt: -71, boil: -62, density: 9.73, electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', electronegativity: 2.2 },

            // Periodo 7
            { number: 87, symbol: 'Fr', name: 'Francio', mass: 223, category: 'alkali-metal', period: 7, group: 1, row: 7, col: 1, 
              melt: 27, boil: 677, density: 1.87, electronConfig: '[Rn] 7s¹', electronegativity: 0.7 },
            { number: 88, symbol: 'Ra', name: 'Radio', mass: 226, category: 'alkaline-earth-metal', period: 7, group: 2, row: 7, col: 2, 
              melt: 696, boil: 1737, density: 5.5, electronConfig: '[Rn] 7s²', electronegativity: 0.9 },
            { number: 89, symbol: 'Ac', name: 'Attinio', mass: 227, category: 'actinide', period: 7, group: 3, row: 7, col: 3, 
              melt: 1051, boil: 3198, density: 10.07, electronConfig: '[Rn] 6d¹ 7s²', electronegativity: 1.1 },
            { number: 90, symbol: 'Th', name: 'Torio', mass: 232.04, category: 'actinide', period: 7, group: 3, row: 9, col: 4, 
              melt: 1750, boil: 4788, density: 11.72, electronConfig: '[Rn] 6d² 7s²', electronegativity: 1.3 },
            { number: 91, symbol: 'Pa', name: 'Protoattinio', mass: 231.04, category: 'actinide', period: 7, group: 3, row: 9, col: 5, 
              melt: 1572, boil: 4000, density: 15.37, electronConfig: '[Rn] 5f² 6d¹ 7s²', electronegativity: 1.5 },
            { number: 92, symbol: 'U', name: 'Uranio', mass: 238.03, category: 'actinide', period: 7, group: 3, row: 9, col: 6, 
              melt: 1135, boil: 4131, density: 18.95, electronConfig: '[Rn] 5f³ 6d¹ 7s²', electronegativity: 1.38 },
            { number: 93, symbol: 'Np', name: 'Nettunio', mass: 237, category: 'actinide', period: 7, group: 3, row: 9, col: 7, 
              melt: 644, boil: 4174, density: 20.25, electronConfig: '[Rn] 5f⁴ 6d¹ 7s²', electronegativity: 1.36 },
            { number: 94, symbol: 'Pu', name: 'Plutonio', mass: 244, category: 'actinide', period: 7, group: 3, row: 9, col: 8, 
              melt: 640, boil: 3228, density: 19.84, electronConfig: '[Rn] 5f⁶ 7s²', electronegativity: 1.28 },
            { number: 95, symbol: 'Am', name: 'Americio', mass: 243, category: 'actinide', period: 7, group: 3, row: 9, col: 9, 
              melt: 1176, boil: 2607, density: 13.69, electronConfig: '[Rn] 5f⁷ 7s²', electronegativity: 1.3 },
            { number: 96, symbol: 'Cm', name: 'Curio', mass: 247, category: 'actinide', period: 7, group: 3, row: 9, col: 10, 
              melt: 1345, boil: 3110, density: 13.51, electronConfig: '[Rn] 5f⁷ 6d¹ 7s²', electronegativity: 1.3 },
            { number: 97, symbol: 'Bk', name: 'Berkelio', mass: 247, category: 'actinide', period: 7, group: 3, row: 9, col: 11, 
              melt: 1050, boil: 2627, density: 14.79, electronConfig: '[Rn] 5f⁹ 7s²', electronegativity: 1.3 },
            { number: 98, symbol: 'Cf', name: 'Californio', mass: 251, category: 'actinide', period: 7, group: 3, row: 9, col: 12, 
              melt: 900, boil: 1743, density: 15.1, electronConfig: '[Rn] 5f¹⁰ 7s²', electronegativity: 1.3 },
            { number: 99, symbol: 'Es', name: 'Einsteinio', mass: 252, category: 'actinide', period: 7, group: 3, row: 9, col: 13, 
              melt: 860, boil: 1269, density: 8.84, electronConfig: '[Rn] 5f¹¹ 7s²', electronegativity: 1.3 },
            { number: 100, symbol: 'Fm', name: 'Fermio', mass: 257, category: 'actinide', period: 7, group: 3, row: 9, col: 14, 
              melt: 1527, boil: null, density: null, electronConfig: '[Rn] 5f¹² 7s²', electronegativity: 1.3 },
            { number: 101, symbol: 'Md', name: 'Mendelevio', mass: 258, category: 'actinide', period: 7, group: 3, row: 9, col: 15, 
              melt: 827, boil: null, density: null, electronConfig: '[Rn] 5f¹³ 7s²', electronegativity: 1.3 },
            { number: 102, symbol: 'No', name: 'Nobelio', mass: 259, category: 'actinide', period: 7, group: 3, row: 9, col: 16, 
              melt: 827, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 7s²', electronegativity: 1.3 },
            { number: 103, symbol: 'Lr', name: 'Laurenzio', mass: 262, category: 'actinide', period: 7, group: 3, row: 9, col: 17, 
              melt: 1627, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 7s² 7p¹', electronegativity: null },
            { number: 104, symbol: 'Rf', name: 'Rutherfordio', mass: 267, category: 'transition-metal', period: 7, group: 4, row: 7, col: 4, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d² 7s²', electronegativity: null },
            { number: 105, symbol: 'Db', name: 'Dubnio', mass: 268, category: 'transition-metal', period: 7, group: 5, row: 7, col: 5, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d³ 7s²', electronegativity: null },
            { number: 106, symbol: 'Sg', name: 'Seaborgio', mass: 271, category: 'transition-metal', period: 7, group: 6, row: 7, col: 6, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d⁴ 7s²', electronegativity: null },
            { number: 107, symbol: 'Bh', name: 'Bohrio', mass: 272, category: 'transition-metal', period: 7, group: 7, row: 7, col: 7, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d⁵ 7s²', electronegativity: null },
            { number: 108, symbol: 'Hs', name: 'Hassio', mass: 270, category: 'transition-metal', period: 7, group: 8, row: 7, col: 8, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d⁶ 7s²', electronegativity: null },
            { number: 109, symbol: 'Mt', name: 'Meitnerio', mass: 276, category: 'transition-metal', period: 7, group: 9, row: 7, col: 9, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d⁷ 7s²', electronegativity: null },
            { number: 110, symbol: 'Ds', name: 'Darmstadio', mass: 281, category: 'transition-metal', period: 7, group: 10, row: 7, col: 10, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d⁸ 7s²', electronegativity: null },
            { number: 111, symbol: 'Rg', name: 'Roentgenio', mass: 280, category: 'transition-metal', period: 7, group: 11, row: 7, col: 11, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d⁹ 7s²', electronegativity: null },
            { number: 112, symbol: 'Cn', name: 'Copernico', mass: 285, category: 'transition-metal', period: 7, group: 12, row: 7, col: 12, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s²', electronegativity: null },
            { number: 113, symbol: 'Nh', name: 'Nihonio', mass: 284, category: 'post-transition-metal', period: 7, group: 13, row: 7, col: 13, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', electronegativity: null },
            { number: 114, symbol: 'Fl', name: 'Flerovio', mass: 289, category: 'post-transition-metal', period: 7, group: 14, row: 7, col: 14, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', electronegativity: null },
            { number: 115, symbol: 'Mc', name: 'Moscovio', mass: 288, category: 'post-transition-metal', period: 7, group: 15, row: 7, col: 15, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', electronegativity: null },
            { number: 116, symbol: 'Lv', name: 'Livermorio', mass: 293, category: 'post-transition-metal', period: 7, group: 16, row: 7, col: 16, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', electronegativity: null },
            { number: 117, symbol: 'Ts', name: 'Tennessio', mass: 294, category: 'halogen', period: 7, group: 17, row: 7, col: 17, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', electronegativity: null },
            { number: 118, symbol: 'Og', name: 'Oganesson', mass: 294, category: 'noble-gas', period: 7, group: 18, row: 7, col: 18, 
              melt: null, boil: null, density: null, electronConfig: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', electronegativity: null }
        ];
    }

    initializeDOMElements() {
        this.periodicTableEl = document.getElementById('periodicTable');
        this.searchInput = document.getElementById('searchInput');
        this.clearSearchBtn = document.getElementById('clearSearch');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.quizModeToggle = document.getElementById('quizMode');
        this.tooltip = document.getElementById('tooltip');
        this.tooltipContent = document.getElementById('tooltipContent');
        this.elementModal = new bootstrap.Modal(document.getElementById('elementModal'));
    }

    bindEvents() {
        // Search functionality
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        this.clearSearchBtn.addEventListener('click', () => {
            this.searchInput.value = '';
            this.clearHighlights();
        });

        // Filter functionality
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e.target.dataset.filter));
        });

        // Quiz mode toggle
        this.quizModeToggle.addEventListener('change', (e) => {
            this.quizMode = e.target.checked;
            this.toggleQuizMode();
        });

        // Global mouse move for tooltip positioning
        document.addEventListener('mousemove', (e) => this.positionTooltip(e));
    }

    renderPeriodicTable() {
        this.periodicTableEl.innerHTML = '';

        this.elements.forEach(element => {
            const elementDiv = this.createElement(element);
            this.periodicTableEl.appendChild(elementDiv);
        });
    }

    createElement(element) {
        const div = document.createElement('div');
        div.className = `element ${element.category}`;
        div.dataset.number = element.number;
        div.style.gridRow = element.row;
        div.style.gridColumn = element.col;

        div.innerHTML = `
            <div class="atomic-number">${element.number}</div>
            <div class="symbol">${element.symbol}</div>
            <div class="name">${element.name}</div>
        `;

        // Event listeners
        div.addEventListener('mouseenter', () => this.showTooltip(element));
        div.addEventListener('mouseleave', () => this.hideTooltip());
        div.addEventListener('click', () => this.showElementDetails(element));

        return div;
    }

    showTooltip(element) {
        const content = `
            <h6>${element.name} (${element.symbol})</h6>
            <div class="property">
                <span class="property-label">Numero atomico:</span>
                <span class="property-value">${element.number}</span>
            </div>
            <div class="property">
                <span class="property-label">Massa atomica:</span>
                <span class="property-value">${element.mass} u</span>
            </div>
            <div class="property">
                <span class="property-label">Categoria:</span>
                <span class="property-value">${this.getCategoryName(element.category)}</span>
            </div>
            <div class="property">
                <span class="property-label">Configurazione:</span>
                <span class="property-value">${element.electronConfig}</span>
            </div>
            ${element.electronegativity ? `
            <div class="property">
                <span class="property-label">Elettronegatività:</span>
                <span class="property-value">${element.electronegativity}</span>
            </div>
            ` : ''}
        `;

        this.tooltipContent.innerHTML = content;
        this.tooltip.classList.add('show');
    }

    hideTooltip() {
        this.tooltip.classList.remove('show');
    }

    positionTooltip(e) {
        if (this.tooltip.classList.contains('show')) {
            const tooltipRect = this.tooltip.getBoundingClientRect();
            let left = e.clientX + 15;
            let top = e.clientY + 15;

            // Prevent tooltip from going off screen
            if (left + tooltipRect.width > window.innerWidth) {
                left = e.clientX - tooltipRect.width - 15;
            }
            if (top + tooltipRect.height > window.innerHeight) {
                top = e.clientY - tooltipRect.height - 15;
            }

            this.tooltip.style.left = `${left}px`;
            this.tooltip.style.top = `${top}px`;
        }
    }

    showElementDetails(element) {
        const modal = document.getElementById('elementModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');

        modalTitle.textContent = `${element.name} (${element.symbol})`;

        // Gestione sicura dei valori null/undefined
        const formatValue = (value, unit = '') => {
            if (value === null || value === undefined) return 'Non disponibile';
            return `${value}${unit ? ' ' + unit : ''}`;
        };

        const modalContent = `
            <div class="modal-element-header">
                <div class="modal-element-symbol ${element.category}">
                    ${element.symbol}
                </div>
                <div class="modal-element-info">
                    <h3>${element.name}</h3>
                    <div class="atomic-number">Numero atomico: ${element.number}</div>
                    <div class="category">${this.getCategoryName(element.category)}</div>
                    <div class="period-group">Periodo ${element.period}, Gruppo ${element.group}</div>
                </div>
            </div>

            <div class="properties-grid">
                <div class="property-card">
                    <h6>Massa Atomica</h6>
                    <div class="value">${formatValue(element.mass)}</div>
                    <div class="unit">u (uma)</div>
                </div>
                <div class="property-card">
                    <h6>Punto di Fusione</h6>
                    <div class="value">${formatValue(element.melt)}</div>
                    <div class="unit">°C</div>
                </div>
                <div class="property-card">
                    <h6>Punto di Ebollizione</h6>
                    <div class="value">${formatValue(element.boil)}</div>
                    <div class="unit">°C</div>
                </div>
                <div class="property-card">
                    <h6>Densità</h6>
                    <div class="value">${formatValue(element.density)}</div>
                    <div class="unit">g/cm³</div>
                </div>
                <div class="property-card">
                    <h6>Configurazione Elettronica</h6>
                    <div class="value">${formatValue(element.electronConfig)}</div>
                </div>
                <div class="property-card">
                    <h6>Elettronegatività</h6>
                    <div class="value">${formatValue(element.electronegativity)}</div>
                    <div class="unit">Scala Pauling</div>
                </div>
            </div>
        `;

        modalBody.innerHTML = modalContent;
        this.elementModal.show();

        // Quiz mode - reveal element
        if (this.quizMode) {
            this.revealedElements.add(element.number);
            const elementDiv = document.querySelector(`[data-number="${element.number}"]`);
            elementDiv.classList.add('revealed');
        }
    }

    handleSearch(query) {
        this.clearHighlights();
        
        if (!query.trim()) return;

        const matches = this.elements.filter(element => 
            element.name.toLowerCase().includes(query.toLowerCase()) ||
            element.symbol.toLowerCase().includes(query.toLowerCase()) ||
            element.number.toString() === query
        );

        matches.forEach(element => {
            const elementDiv = document.querySelector(`[data-number="${element.number}"]`);
            if (elementDiv) {
                elementDiv.classList.add('highlighted');
                elementDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

    clearHighlights() {
        document.querySelectorAll('.element.highlighted').forEach(el => {
            el.classList.remove('highlighted');
        });
    }

    handleFilter(filter) {
        // Update active filter button
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');

        this.currentFilter = filter;

        // Show/hide elements based on filter
        document.querySelectorAll('.element').forEach(elementDiv => {
            const elementNumber = parseInt(elementDiv.dataset.number);
            const element = this.elements.find(el => el.number === elementNumber);

            if (filter === 'all' || this.matchesFilter(element, filter)) {
                elementDiv.classList.remove('hidden');
            } else {
                elementDiv.classList.add('hidden');
            }
        });
    }

    matchesFilter(element, filter) {
        switch (filter) {
            case 'metal':
                return ['alkali-metal', 'alkaline-earth-metal', 'transition-metal', 'post-transition-metal'].includes(element.category);
            case 'metalloid':
                return element.category === 'metalloid';
            case 'nonmetal':
                return ['nonmetal', 'halogen'].includes(element.category);
            case 'noble-gas':
                return element.category === 'noble-gas';
            default:
                return element.category === filter;
        }
    }

    toggleQuizMode() {
        const tableContainer = document.querySelector('.table-container');
        
        if (this.quizMode) {
            tableContainer.classList.add('quiz-mode');
            this.revealedElements.clear();
        } else {
            tableContainer.classList.remove('quiz-mode');
            document.querySelectorAll('.element.revealed').forEach(el => {
                el.classList.remove('revealed');
            });
        }
    }

    getCategoryName(category) {
        const categoryNames = {
            'alkali-metal': 'Metallo alcalino',
            'alkaline-earth-metal': 'Metallo alcalino-terroso',
            'transition-metal': 'Metallo di transizione',
            'post-transition-metal': 'Metallo post-transizione',
            'metalloid': 'Metalloide',
            'nonmetal': 'Non metallo',
            'halogen': 'Alogeno',
            'noble-gas': 'Gas nobile',
            'lanthanide': 'Lantanide',
            'actinide': 'Attinide'
        };
        return categoryNames[category] || category;
    }
}

// Inizializza l'applicazione
document.addEventListener('DOMContentLoaded', () => {
    new InteractivePeriodicTable();
});