document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DATOS DE ELEMENTOS (Versión IUPAC Sc-Y-Lu-Lr) ---
    // Lu(71) y Lr(103) están en el bloque principal.
    // Los bloques F (filas 9 y 10) ahora tienen 14 elementos cada uno.
    const elementos = [
        // --- FILAS 1-5 (Sin cambios) ---
        { numero: 1, simbolo: 'H', nombre: 'Hidrógeno', masa: 1.008, categoria: 'no-metal', x: 1, y: 1, estado: 'Gas', fusion: 13.99, config: '1s¹' },
        { numero: 2, simbolo: 'He', nombre: 'Helio', masa: 4.0026, categoria: 'gas-noble', x: 18, y: 1, estado: 'Gas', fusion: 0.95, config: '1s²' },
        { numero: 3, simbolo: 'Li', nombre: 'Litio', masa: 6.94, categoria: 'alcalino', x: 1, y: 2, estado: 'Sólido', fusion: 453.65, config: '[He] 2s¹' },
        { numero: 4, simbolo: 'Be', nombre: 'Berilio', masa: 9.0122, categoria: 'alcalinoterreo', x: 2, y: 2, estado: 'Sólido', fusion: 1560, config: '[He] 2s²' },
        { numero: 5, simbolo: 'B', nombre: 'Boro', masa: 10.81, categoria: 'metaloide', x: 13, y: 2, estado: 'Sólido', fusion: 2349, config: '[He] 2s² 2p¹' },
        { numero: 6, simbolo: 'C', nombre: 'Carbono', masa: 12.011, categoria: 'no-metal', x: 14, y: 2, estado: 'Sólido', fusion: 3800, config: '[He] 2s² 2p²' },
        { numero: 7, simbolo: 'N', nombre: 'Nitrógeno', masa: 14.007, categoria: 'no-metal', x: 15, y: 2, estado: 'Gas', fusion: 63.15, config: '[He] 2s² 2p³' },
        { numero: 8, simbolo: 'O', nombre: 'Oxígeno', masa: 15.999, categoria: 'no-metal', x: 16, y: 2, estado: 'Gas', fusion: 54.36, config: '[He] 2s² 2p⁴' },
        { numero: 9, simbolo: 'F', nombre: 'Flúor', masa: 18.998, categoria: 'halogeno', x: 17, y: 2, estado: 'Gas', fusion: 53.53, config: '[He] 2s² 2p⁵' },
        { numero: 10, simbolo: 'Ne', nombre: 'Neón', masa: 20.180, categoria: 'gas-noble', x: 18, y: 2, estado: 'Gas', fusion: 24.56, config: '[He] 2s² 2p⁶' },
        { numero: 11, simbolo: 'Na', nombre: 'Sodio', masa: 22.990, categoria: 'alcalino', x: 1, y: 3, estado: 'Sólido', fusion: 370.94, config: '[Ne] 3s¹' },
        { numero: 12, simbolo: 'Mg', nombre: 'Magnesio', masa: 24.305, categoria: 'alcalinoterreo', x: 2, y: 3, estado: 'Sólido', fusion: 923, config: '[Ne] 3s²' },
        { numero: 13, simbolo: 'Al', nombre: 'Aluminio', masa: 26.982, categoria: 'metal-post-transicional', x: 13, y: 3, estado: 'Sólido', fusion: 933.47, config: '[Ne] 3s² 3p¹' },
        { numero: 14, simbolo: 'Si', nombre: 'Silicio', masa: 28.085, categoria: 'metaloide', x: 14, y: 3, estado: 'Sólido', fusion: 1687, config: '[Ne] 3s² 3p²' },
        { numero: 15, simbolo: 'P', nombre: 'Fósforo', masa: 30.974, categoria: 'no-metal', x: 15, y: 3, estado: 'Sólido', fusion: 317.3, config: '[Ne] 3s² 3p³' },
        { numero: 16, simbolo: 'S', nombre: 'Azufre', masa: 32.06, categoria: 'no-metal', x: 16, y: 3, estado: 'Sólido', fusion: 388.36, config: '[Ne] 3s² 3p⁴' },
        { numero: 17, simbolo: 'Cl', nombre: 'Cloro', masa: 35.45, categoria: 'halogeno', x: 17, y: 3, estado: 'Gas', fusion: 171.6, config: '[Ne] 3s² 3p⁵' },
        { numero: 18, simbolo: 'Ar', nombre: 'Argón', masa: 39.948, categoria: 'gas-noble', x: 18, y: 3, estado: 'Gas', fusion: 83.81, config: '[Ne] 3s² 3p⁶' },
        { numero: 19, simbolo: 'K', nombre: 'Potasio', masa: 39.098, categoria: 'alcalino', x: 1, y: 4, estado: 'Sólido', fusion: 336.7, config: '[Ar] 4s¹' },
        { numero: 20, simbolo: 'Ca', nombre: 'Calcio', masa: 40.078, categoria: 'alcalinoterreo', x: 2, y: 4, estado: 'Sólido', fusion: 1115, config: '[Ar] 4s²' },
        { numero: 21, simbolo: 'Sc', nombre: 'Escandio', masa: 44.956, categoria: 'metal-transicion', x: 3, y: 4, estado: 'Sólido', fusion: 1814, config: '[Ar] 3d¹ 4s²' },
        { numero: 22, simbolo: 'Ti', nombre: 'Titanio', masa: 47.867, categoria: 'metal-transicion', x: 4, y: 4, estado: 'Sólido', fusion: 1941, config: '[Ar] 3d² 4s²' },
        { numero: 23, simbolo: 'V', nombre: 'Vanadio', masa: 50.942, categoria: 'metal-transicion', x: 5, y: 4, estado: 'Sólido', fusion: 2183, config: '[Ar] 3d³ 4s²' },
        { numero: 24, simbolo: 'Cr', nombre: 'Cromo', masa: 51.996, categoria: 'metal-transicion', x: 6, y: 4, estado: 'Sólido', fusion: 2180, config: '[Ar] 3d⁵ 4s¹' },
        { numero: 25, simbolo: 'Mn', nombre: 'Manganeso', masa: 54.938, categoria: 'metal-transicion', x: 7, y: 4, estado: 'Sólido', fusion: 1519, config: '[Ar] 3d⁵ 4s²' },
        { numero: 26, simbolo: 'Fe', nombre: 'Hierro', masa: 55.845, categoria: 'metal-transicion', x: 8, y: 4, estado: 'Sólido', fusion: 1811, config: '[Ar] 3d⁶ 4s²' },
        { numero: 27, simbolo: 'Co', nombre: 'Cobalto', masa: 58.933, categoria: 'metal-transicion', x: 9, y: 4, estado: 'Sólido', fusion: 1768, config: '[Ar] 3d⁷ 4s²' },
        { numero: 28, simbolo: 'Ni', nombre: 'Níquel', masa: 58.693, categoria: 'metal-transicion', x: 10, y: 4, estado: 'Sólido', fusion: 1728, config: '[Ar] 3d⁸ 4s²' },
        { numero: 29, simbolo: 'Cu', nombre: 'Cobre', masa: 63.546, categoria: 'metal-transicion', x: 11, y: 4, estado: 'Sólido', fusion: 1357.77, config: '[Ar] 3d¹⁰ 4s¹' },
        { numero: 30, simbolo: 'Zn', nombre: 'Zinc', masa: 65.38, categoria: 'metal-transicion', x: 12, y: 4, estado: 'Sólido', fusion: 692.68, config: '[Ar] 3d¹⁰ 4s²' },
        { numero: 31, simbolo: 'Ga', nombre: 'Galio', masa: 69.723, categoria: 'metal-post-transicional', x: 13, y: 4, estado: 'Sólido', fusion: 302.91, config: '[Ar] 3d¹⁰ 4s² 4p¹' },
        { numero: 32, simbolo: 'Ge', nombre: 'Germanio', masa: 72.630, categoria: 'metaloide', x: 14, y: 4, estado: 'Sólido', fusion: 1211.4, config: '[Ar] 3d¹⁰ 4s² 4p²' },
        { numero: 33, simbolo: 'As', nombre: 'Arsénico', masa: 74.922, categoria: 'metaloide', x: 15, y: 4, estado: 'Sólido', fusion: 1090, config: '[Ar] 3d¹⁰ 4s² 4p³' },
        { numero: 34, simbolo: 'Se', nombre: 'Selenio', masa: 78.971, categoria: 'no-metal', x: 16, y: 4, estado: 'Sólido', fusion: 494, config: '[Ar] 3d¹⁰ 4s² 4p⁴' },
        { numero: 35, simbolo: 'Br', nombre: 'Bromo', masa: 79.904, categoria: 'halogeno', x: 17, y: 4, estado: 'Líquido', fusion: 265.95, config: '[Ar] 3d¹⁰ 4s² 4p⁵' },
        { numero: 36, simbolo: 'Kr', nombre: 'Kriptón', masa: 83.798, categoria: 'gas-noble', x: 18, y: 4, estado: 'Gas', fusion: 115.78, config: '[Ar] 3d¹⁰ 4s² 4p⁶' },
        { numero: 37, simbolo: 'Rb', nombre: 'Rubidio', masa: 85.468, categoria: 'alcalino', x: 1, y: 5, estado: 'Sólido', fusion: 312.45, config: '[Kr] 5s¹' },
        { numero: 38, simbolo: 'Sr', nombre: 'Estroncio', masa: 87.62, categoria: 'alcalinoterreo', x: 2, y: 5, estado: 'Sólido', fusion: 1050, config: '[Kr] 5s²' },
        { numero: 39, simbolo: 'Y', nombre: 'Itrio', masa: 88.906, categoria: 'metal-transicion', x: 3, y: 5, estado: 'Sólido', fusion: 1799, config: '[Kr] 4d¹ 5s²' },
        { numero: 40, simbolo: 'Zr', nombre: 'Zirconio', masa: 91.224, categoria: 'metal-transicion', x: 4, y: 5, estado: 'Sólido', fusion: 2128, config: '[Kr] 4d² 5s²' },
        { numero: 41, simbolo: 'Nb', nombre: 'Niobio', masa: 92.906, categoria: 'metal-transicion', x: 5, y: 5, estado: 'Sólido', fusion: 2750, config: '[Kr] 4d⁴ 5s¹' },
        { numero: 42, simbolo: 'Mo', nombre: 'Molibdeno', masa: 95.96, categoria: 'metal-transicion', x: 6, y: 5, estado: 'Sólido', fusion: 2896, config: '[Kr] 4d⁵ 5s¹' },
        { numero: 43, simbolo: 'Tc', nombre: 'Tecnecio', masa: 98, categoria: 'metal-transicion', x: 7, y: 5, estado: 'Sólido', fusion: 2430, config: '[Kr] 4d⁵ 5s²' },
        { numero: 44, simbolo: 'Ru', nombre: 'Rutenio', masa: 101.07, categoria: 'metal-transicion', x: 8, y: 5, estado: 'Sólido', fusion: 2607, config: '[Kr] 4d⁷ 5s¹' },
        { numero: 45, simbolo: 'Rh', nombre: 'Rodio', masa: 102.91, categoria: 'metal-transicion', x: 9, y: 5, estado: 'Sólido', fusion: 2237, config: '[Kr] 4d⁸ 5s¹' },
        { numero: 46, simbolo: 'Pd', nombre: 'Paladio', masa: 106.42, categoria: 'metal-transicion', x: 10, y: 5, estado: 'Sólido', fusion: 1828.05, config: '[Kr] 4d¹⁰' },
        { numero: 47, simbolo: 'Ag', nombre: 'Plata', masa: 107.87, categoria: 'metal-transicion', x: 11, y: 5, estado: 'Sólido', fusion: 1234.93, config: '[Kr] 4d¹⁰ 5s¹' },
        { numero: 48, simbolo: 'Cd', nombre: 'Cadmio', masa: 112.41, categoria: 'metal-transicion', x: 12, y: 5, estado: 'Sólido', fusion: 594.22, config: '[Kr] 4d¹⁰ 5s²' },
        { numero: 49, simbolo: 'In', nombre: 'Indio', masa: 114.82, categoria: 'metal-post-transicional', x: 13, y: 5, estado: 'Sólido', fusion: 429.75, config: '[Kr] 4d¹⁰ 5s² 5p¹' },
        { numero: 50, simbolo: 'Sn', nombre: 'Estaño', masa: 118.71, categoria: 'metal-post-transicional', x: 14, y: 5, estado: 'Sólido', fusion: 505.08, config: '[Kr] 4d¹⁰ 5s² 5p²' },
        { numero: 51, simbolo: 'Sb', nombre: 'Antimonio', masa: 121.76, categoria: 'metaloide', x: 15, y: 5, estado: 'Sólido', fusion: 903.78, config: '[Kr] 4d¹⁰ 5s² 5p³' },
        { numero: 52, simbolo: 'Te', nombre: 'Telurio', masa: 127.60, categoria: 'metaloide', x: 16, y: 5, estado: 'Sólido', fusion: 722.66, config: '[Kr] 4d¹⁰ 5s² 5p⁴' },
        { numero: 53, simbolo: 'I', nombre: 'Yodo', masa: 126.90, categoria: 'halogeno', x: 17, y: 5, estado: 'Sólido', fusion: 386.85, config: '[Kr] 4d¹⁰ 5s² 5p⁵' },
        { numero: 54, simbolo: 'Xe', nombre: 'Xenón', masa: 131.29, categoria: 'gas-noble', x: 18, y: 5, estado: 'Gas', fusion: 161.4, config: '[Kr] 4d¹⁰ 5s² 5p⁶' },
        
        // --- FILA 6 (CAMBIOS) ---
        { numero: 55, simbolo: 'Cs', nombre: 'Cesio', masa: 132.91, categoria: 'alcalino', x: 1, y: 6, estado: 'Sólido', fusion: 301.7, config: '[Xe] 6s¹' },
        { numero: 56, simbolo: 'Ba', nombre: 'Bario', masa: 137.33, categoria: 'alcalinoterreo', x: 2, y: 6, estado: 'Sólido', fusion: 1000, config: '[Xe] 6s²' },
        // Lu(71) AHORA VA AQUÍ
        { numero: 71, simbolo: 'Lu', nombre: 'Lutecio', masa: 174.97, categoria: 'metal-transicion', x: 3, y: 6, estado: 'Sólido', fusion: 1936, config: '[Xe] 4f¹⁴ 5d¹ 6s²' },
        { numero: 72, simbolo: 'Hf', nombre: 'Hafnio', masa: 178.49, categoria: 'metal-transicion', x: 4, y: 6, estado: 'Sólido', fusion: 2506, config: '[Xe] 4f¹⁴ 5d² 6s²' },
        { numero: 73, simbolo: 'Ta', nombre: 'Tántalo', masa: 180.95, categoria: 'metal-transicion', x: 5, y: 6, estado: 'Sólido', fusion: 3290, config: '[Xe] 4f¹⁴ 5d³ 6s²' },
        { numero: 74, simbolo: 'W', nombre: 'Wolframio', masa: 183.84, categoria: 'metal-transicion', x: 6, y: 6, estado: 'Sólido', fusion: 3695, config: '[Xe] 4f¹⁴ 5d⁴ 6s²' },
        { numero: 75, simbolo: 'Re', nombre: 'Renio', masa: 186.21, categoria: 'metal-transicion', x: 7, y: 6, estado: 'Sólido', fusion: 3459, config: '[Xe] 4f¹⁴ 5d⁵ 6s²' },
        { numero: 76, simbolo: 'Os', nombre: 'Osmio', masa: 190.23, categoria: 'metal-transicion', x: 8, y: 6, estado: 'Sólido', fusion: 3306, config: '[Xe] 4f¹⁴ 5d⁶ 6s²' },
        { numero: 77, simbolo: 'Ir', nombre: 'Iridio', masa: 192.22, categoria: 'metal-transicion', x: 9, y: 6, estado: 'Sólido', fusion: 2719, config: '[Xe] 4f¹⁴ 5d⁷ 6s²' },
        { numero: 78, simbolo: 'Pt', nombre: 'Platino', masa: 195.08, categoria: 'metal-transicion', x: 10, y: 6, estado: 'Sólido', fusion: 2041.4, config: '[Xe] 4f¹⁴ 5d⁹ 6s¹' },
        { numero: 79, simbolo: 'Au', nombre: 'Oro', masa: 196.97, categoria: 'metal-transicion', x: 11, y: 6, estado: 'Sólido', fusion: 1337.33, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹' },
        { numero: 80, simbolo: 'Hg', nombre: 'Mercurio', masa: 200.59, categoria: 'metal-transicion', x: 12, y: 6, estado: 'Líquido', fusion: 234.32, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s²' },
        { numero: 81, simbolo: 'Tl', nombre: 'Talio', masa: 204.38, categoria: 'metal-post-transicional', x: 13, y: 6, estado: 'Sólido', fusion: 577, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹' },
        { numero: 82, simbolo: 'Pb', nombre: 'Plomo', masa: 207.2, categoria: 'metal-post-transicional', x: 14, y: 6, estado: 'Sólido', fusion: 600.61, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²' },
        { numero: 83, simbolo: 'Bi', nombre: 'Bismuto', masa: 208.98, categoria: 'metal-post-transicional', x: 15, y: 6, estado: 'Sólido', fusion: 544.7, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³' },
        { numero: 84, simbolo: 'Po', nombre: 'Polonio', masa: 209, categoria: 'metaloide', x: 16, y: 6, estado: 'Sólido', fusion: 527, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴' },
        { numero: 85, simbolo: 'At', nombre: 'Astato', masa: 210, categoria: 'halogeno', x: 17, y: 6, estado: 'Sólido', fusion: 575, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵' },
        { numero: 86, simbolo: 'Rn', nombre: 'Radón', masa: 222, categoria: 'gas-noble', x: 18, y: 6, estado: 'Gas', fusion: 202, config: '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶' },

        // --- FILA 7 (CAMBIOS) ---
        { numero: 87, simbolo: 'Fr', nombre: 'Francio', masa: 223, categoria: 'alcalino', x: 1, y: 7, estado: 'Sólido', fusion: 300, config: '[Rn] 7s¹' },
        { numero: 88, simbolo: 'Ra', nombre: 'Radio', masa: 226, categoria: 'alcalinoterreo', x: 2, y: 7, estado: 'Sólido', fusion: 973, config: '[Rn] 7s²' },
        // Lr(103) AHORA VA AQUÍ
        { numero: 103, simbolo: 'Lr', nombre: 'Lawrencio', masa: 262, categoria: 'metal-transicion', x: 3, y: 7, estado: 'Sólido', fusion: 1900, config: '[Rn] 5f¹⁴ 7s² 7p¹' },
        { numero: 104, simbolo: 'Rf', nombre: 'Rutherfordio', masa: 267, categoria: 'metal-transicion', x: 4, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d² 7s²' },
        { numero: 105, simbolo: 'Db', nombre: 'Dubnio', masa: 270, categoria: 'metal-transicion', x: 5, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d³ 7s²' },
        { numero: 106, simbolo: 'Sg', nombre: 'Seaborgio', masa: 271, categoria: 'metal-transicion', x: 6, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d⁴ 7s²' },
        { numero: 107, simbolo: 'Bh', nombre: 'Bohrio', masa: 270, categoria: 'metal-transicion', x: 7, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d⁵ 7s²' },
        { numero: 108, simbolo: 'Hs', nombre: 'Hasio', masa: 277, categoria: 'metal-transicion', x: 8, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d⁶ 7s²' },
        { numero: 109, simbolo: 'Mt', nombre: 'Meitnerio', masa: 278, categoria: 'metal-transicion', x: 9, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d⁷ 7s²' },
        { numero: 110, simbolo: 'Ds', nombre: 'Darmstatio', masa: 281, categoria: 'metal-transicion', x: 10, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d⁸ 7s²' },
        { numero: 111, simbolo: 'Rg', nombre: 'Roentgenio', masa: 282, categoria: 'metal-transicion', x: 11, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d⁹ 7s²' },
        { numero: 112, simbolo: 'Cn', nombre: 'Copernicio', masa: 285, categoria: 'metal-transicion', x: 12, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s²' },
        { numero: 113, simbolo: 'Nh', nombre: 'Nihonio', masa: 286, categoria: 'metal-post-transicional', x: 13, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹' },
        { numero: 114, simbolo: 'Fl', nombre: 'Flerovio', masa: 289, categoria: 'metal-post-transicional', x: 14, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²' },
        { numero: 115, simbolo: 'Mc', nombre: 'Moscovio', masa: 290, categoria: 'metal-post-transicional', x: 15, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³' },
        { numero: 116, simbolo: 'Lv', nombre: 'Livermorio', masa: 293, categoria: 'metal-post-transicional', x: 16, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴' },
        { numero: 117, simbolo: 'Ts', nombre: 'Teneso', masa: 294, categoria: 'halogeno', x: 17, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵' },
        { numero: 118, simbolo: 'Og', nombre: 'Oganesón', masa: 294, categoria: 'gas-noble', x: 18, y: 7, estado: 'Desconocido', fusion: null, config: '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶' },

        // --- Lantánidos (fila 9) - AHORA 14 ELEMENTOS (La-Yb) ---
        // Se reajustaron las 'x' de (x:3 a x:16)
        { numero: 57, simbolo: 'La', nombre: 'Lantano', masa: 138.91, categoria: 'lantanido', x: 3, y: 9, estado: 'Sólido', fusion: 1193, config: '[Xe] 5d¹ 6s²' },
        { numero: 58, simbolo: 'Ce', nombre: 'Cerio', masa: 140.12, categoria: 'lantanido', x: 4, y: 9, estado: 'Sólido', fusion: 1068, config: '[Xe] 4f¹ 5d¹ 6s²' },
        { numero: 59, simbolo: 'Pr', nombre: 'Praseodimio', masa: 140.91, categoria: 'lantanido', x: 5, y: 9, estado: 'Sólido', fusion: 1208, config: '[Xe] 4f³ 6s²' },
        { numero: 60, simbolo: 'Nd', nombre: 'Neodimio', masa: 144.24, categoria: 'lantanido', x: 6, y: 9, estado: 'Sólido', fusion: 1297, config: '[Xe] 4f⁴ 6s²' },
        { numero: 61, simbolo: 'Pm', nombre: 'Prometio', masa: 145, categoria: 'lantanido', x: 7, y: 9, estado: 'Sólido', fusion: 1315, config: '[Xe] 4f⁵ 6s²' },
        { numero: 62, simbolo: 'Sm', nombre: 'Samario', masa: 150.36, categoria: 'lantanido', x: 8, y: 9, estado: 'Sólido', fusion: 1345, config: '[Xe] 4f⁶ 6s²' },
        { numero: 63, simbolo: 'Eu', nombre: 'Europio', masa: 151.96, categoria: 'lantanido', x: 9, y: 9, estado: 'Sólido', fusion: 1099, config: '[Xe] 4f⁷ 6s²' },
        { numero: 64, simbolo: 'Gd', nombre: 'Gadolinio', masa: 157.25, categoria: 'lantanido', x: 10, y: 9, estado: 'Sólido', fusion: 1585, config: '[Xe] 4f⁷ 5d¹ 6s²' },
        { numero: 65, simbolo: 'Tb', nombre: 'Terbio', masa: 158.93, categoria: 'lantanido', x: 11, y: 9, estado: 'Sólido', fusion: 1629, config: '[Xe] 4f⁹ 6s²' },
        { numero: 66, simbolo: 'Dy', nombre: 'Disprosio', masa: 162.50, categoria: 'lantanido', x: 12, y: 9, estado: 'Sólido', fusion: 1680, config: '[Xe] 4f¹⁰ 6s²' },
        { numero: 67, simbolo: 'Ho', nombre: 'Holmio', masa: 164.93, categoria: 'lantanido', x: 13, y: 9, estado: 'Sólido', fusion: 1734, config: '[Xe] 4f¹¹ 6s²' },
        { numero: 68, simbolo: 'Er', nombre: 'Erbio', masa: 167.26, categoria: 'lantanido', x: 14, y: 9, estado: 'Sólido', fusion: 1802, config: '[Xe] 4f¹² 6s²' },
        { numero: 69, simbolo: 'Tm', nombre: 'Tulio', masa: 168.93, categoria: 'lantanido', x: 15, y: 9, estado: 'Sólido', fusion: 1818, config: '[Xe] 4f¹³ 6s²' },
        { numero: 70, simbolo: 'Yb', nombre: 'Iterbio', masa: 173.05, categoria: 'lantanido', x: 16, y: 9, estado: 'Sólido', fusion: 1097, config: '[Xe] 4f¹⁴ 6s²' },
        
        // --- Actínidos (fila 10) - AHORA 14 ELEMENTOS (Ac-No) ---
        // Se reajustaron las 'x' de (x:3 a x:16)
        { numero: 89, simbolo: 'Ac', nombre: 'Actinio', masa: 227, categoria: 'actinido', x: 3, y: 10, estado: 'Sólido', fusion: 1323, config: '[Rn] 6d¹ 7s²' },
        { numero: 90, simbolo: 'Th', nombre: 'Torio', masa: 232.04, categoria: 'actinido', x: 4, y: 10, estado: 'Sólido', fusion: 2023, config: '[Rn] 6d² 7s²' },
        { numero: 91, simbolo: 'Pa', nombre: 'Protactinio', masa: 231.04, categoria: 'actinido', x: 5, y: 10, estado: 'Sólido', fusion: 1841, config: '[Rn] 5f² 6d¹ 7s²' },
        { numero: 92, simbolo: 'U', nombre: 'Uranio', masa: 238.03, categoria: 'actinido', x: 6, y: 10, estado: 'Sólido', fusion: 1405.3, config: '[Rn] 5f³ 6d¹ 7s²' },
        { numero: 93, simbolo: 'Np', nombre: 'Neptunio', masa: 237, categoria: 'actinido', x: 7, y: 10, estado: 'Sólido', fusion: 917, config: '[Rn] 5f⁴ 6d¹ 7s²' },
        { numero: 94, simbolo: 'Pu', nombre: 'Plutonio', masa: 244, categoria: 'actinido', x: 8, y: 10, estado: 'Sólido', fusion: 912.5, config: '[Rn] 5f⁶ 7s²' },
        { numero: 95, simbolo: 'Am', nombre: 'Americio', masa: 243, categoria: 'actinido', x: 9, y: 10, estado: 'Sólido', fusion: 1449, config: '[Rn] 5f⁷ 7s²' },
        { numero: 96, simbolo: 'Cm', nombre: 'Curio', masa: 247, categoria: 'actinido', x: 10, y: 10, estado: 'Sólido', fusion: 1613, config: '[Rn] 5f⁷ 6d¹ 7s²' },
        { numero: 97, simbolo: 'Bk', nombre: 'Berkelio', masa: 247, categoria: 'actinido', x: 11, y: 10, estado: 'Sólido', fusion: 1259, config: '[Rn] 5f⁹ 7s²' },
        { numero: 98, simbolo: 'Cf', nombre: 'Californio', masa: 251, categoria: 'actinido', x: 12, y: 10, estado: 'Sólido', fusion: 1173, config: '[Rn] 5f¹⁰ 7s²' },
        { numero: 99, simbolo: 'Es', nombre: 'Einstenio', masa: 252, categoria: 'actinido', x: 13, y: 10, estado: 'Sólido', fusion: 1133, config: '[Rn] 5f¹¹ 7s²' },
        { numero: 100, simbolo: 'Fm', nombre: 'Fermio', masa: 257, categoria: 'actinido', x: 14, y: 10, estado: 'Sólido', fusion: 1800, config: '[Rn] 5f¹² 7s²' },
        { numero: 101, simbolo: 'Md', nombre: 'Mendelevio', masa: 258, categoria: 'actinido', x: 15, y: 10, estado: 'Sólido', fusion: 1100, config: '[Rn] 5f¹³ 7s²' },
        { numero: 102, simbolo: 'No', nombre: 'Nobelio', masa: 259, categoria: 'actinido', x: 16, y: 10, estado: 'Sólido', fusion: 1100, config: '[Rn] 5f¹⁴ 7s²' }
    ];


    // --- REFERENCIAS A ELEMENTOS DEL DOM ---
    const tablaPeriodica = document.getElementById('tabla-periodica');
    const tooltip = document.getElementById('tooltip');
    const buscador = document.getElementById('buscador');

    // --- FUNCIÓN DE AYUDA PARA FORMATEAR DATOS ---
    function formatarDato(dato, unidad = '') {
        if (dato === null || dato === undefined || dato === 'Desconocido') {
            return '<span class="dato-desconocido">Desconocido</span>';
        }
        return `${dato}${unidad}`;
    }

    // --- FUNCIÓN PARA CREAR LA TABLA ---
    function crearTabla() {
        tablaPeriodica.innerHTML = '';
        
        elementos.forEach(el => {
            const divEl = document.createElement('div');
            
            // --- MANEJO DE ELEMENTOS NORMALES ---
            divEl.className = `elemento ${el.categoria}`;
            divEl.style.gridColumn = el.x;
            divEl.style.gridRow = el.y;

            divEl.innerHTML = `
                <span class="numero">${el.numero}</span>
                <span class="simbolo">${el.simbolo}</span>
                <span class="nombre">${el.nombre}</span>
            `;

            // Guardar datos para el buscador
            divEl.dataset.nombre = el.nombre.toLowerCase();
            divEl.dataset.simbolo = el.simbolo.toLowerCase();
            divEl.dataset.numero = el.numero;

            // --- MANEJADORES DE EVENTOS (HOVER) ---

            divEl.addEventListener('mouseover', () => {
                tooltip.style.display = 'block';
                
                // Formatear datos para el tooltip
                const puntoFusionStr = formatarDato(el.fusion, ' K');
                const estadoFisicoStr = formatarDato(el.estado);
                const configStr = formatarDato(el.config);

                tooltip.innerHTML = `
                    <strong>${el.nombre} (${el.simbolo})</strong><br>
                    Número Atómico: ${el.numero}<br>
                    Masa Atómica: ${el.masa}<br>
                    Categoría: ${el.categoria.replace('-', ' ')}<br>
                    Estado Físico: ${estadoFisicoStr}<br>
                    Punto de Fusión: ${puntoFusionStr}<br>
                    Config. Electrónica: ${configStr}
                `;
            });

            divEl.addEventListener('mousemove', (e) => {
                tooltip.style.left = `${e.pageX + 15}px`;
                tooltip.style.top = `${e.pageY + 10}px`;
            });

            divEl.addEventListener('mouseout', () => {
                tooltip.style.display = 'none';
            });

            tablaPeriodica.appendChild(divEl);
        });
    }

    // --- FUNCIÓN DE BÚSQUEDA (sin cambios) ---
    function filtrarElementos() {
        const termino = buscador.value.toLowerCase().trim();
        const todosLosElementos = document.querySelectorAll('.elemento'); // Ya no hay placeholders

        todosLosElementos.forEach(divEl => {
            const nombre = divEl.dataset.nombre;
            const simbolo = divEl.dataset.simbolo;
            const numero = divEl.dataset.numero;

            const coincide = nombre.includes(termino) || 
                             simbolo.includes(termino) || 
                             numero === termino;

            if (termino === '') {
                divEl.style.opacity = '1';
                divEl.style.pointerEvents = 'auto';
            } else {
                divEl.style.opacity = coincide ? '1' : '0.2';
                divEl.style.pointerEvents = coincide ? 'auto' : 'none';
            }
        });
    }

    // --- INICIALIZACIÓN ---
    crearTabla();
    buscador.addEventListener('input', filtrarElementos);

});