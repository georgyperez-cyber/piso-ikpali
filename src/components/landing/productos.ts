// Catálogo de /landing.
//
// Una entrada por foto final (fotos productos finales/noviembre 13), con el nombre
// de su capa sin la marca. `variantes` son los SKU del inventario de
// pisoikpali.com/admin que muestra esa foto (un anillo en tres tallas es una sola
// foto). Precio y existencias llegan en vivo del admin; RESPALDO es la foto del
// inventario al publicar, por si el admin no responde.
//
// Las fotos se exportan con scripts/fotos-producto/optimizar.py (lee mapa.json,
// foto → id): <id>-800.webp para el tablero y el grid, <id>-1600.webp para la
// pieza abierta. Las jarras de Mot se exportaron con margen (el objeto al 80 %
// del cuadro) porque llenas se veían más grandes que el resto.

export type Variante = { sku: string; talla?: string };

export type Producto = {
  id: string;
  nombre: string;
  marca: string;
  categoria: string;
  variantes: Variante[];
  // Tamaño relativo dentro del tablero (1 = celda completa). Da ritmo: las
  // piezas chicas (anillos, hebillas) no deben verse del tamaño de una jarra.
  tam: number;
  // Borde inferior del objeto dentro de su foto (0 a 1). Sirve para colgar el
  // nombre justo debajo de la pieza y no debajo del aire transparente.
  fondo?: number;
  // Piezas del mismo modelo en otro color: comparten `modelo` y cada una dice su `color`.
  modelo?: string;
  color?: string;
  // Piezas que no pasan por el admin (mobiliario de ikpali studio, sobre pedido):
  // precio fijo con IVA, sin SKU ni existencias.
  precioFijo?: number;
  src: string;
  srcGrande: string;
};

export type EstadoInv = "disponible" | "bajo" | "agotado";
export type Inventario = Record<string, { precio: number | null; disponible: number; estado: EstadoInv }>;

const LISTA: Omit<Producto, "src" | "srcGrande" | "modelo" | "color">[] = [
  { id: "hebilla-piel-de-vibora", nombre: "Hebilla piel de víbora", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-009" }], tam: 0.75, fondo: 0.839 },
  { id: "jarra-azul-nube", nombre: "Jarra azul nube", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-012" }], tam: 1.0, fondo: 0.875 },
  { id: "botella-moteada", nombre: "Botella moteada", marca: "Casa 8", categoria: "Mesa", variantes: [{ sku: "CO-001" }], tam: 1.05, fondo: 0.99 },
  { id: "chilapa-tiger-pendant", nombre: "Chilapa Tiger Pendant", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-002" }], tam: 0.7, fondo: 0.945 },
  { id: "lampara-pe-aluminio", nombre: "Lámpara Pe aluminio", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-008" }], tam: 1.0, fondo: 0.95 },
  { id: "jabon-cubo-chico", nombre: "Jabón cubo chico", marca: "Laguna Cyprien", categoria: "Baño y cuidado personal", variantes: [{ sku: "LC-001" }], tam: 0.55, fondo: 0.765 },
  { id: "cinturon-morado", nombre: "Cinturón morado", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-003", talla: "XS" }, { sku: "KM-002", talla: "S" }], tam: 0.85, fondo: 0.875 },
  { id: "vela-baakel-chica", nombre: "Vela Baakel chica", marca: "Estebanez Studio", categoria: "Velas y aromas", variantes: [{ sku: "ES-002" }], tam: 1.05, fondo: 0.771 },
  { id: "obsidiana-001", nombre: "Revista Obsidiana 001 · Felipe Luna", marca: "Obsidiana", categoria: "Libros y revistas", variantes: [{ sku: "OB-001" }], tam: 0.8, fondo: 0.93 },
  { id: "plato-azul-nube", nombre: "Plato azul nube", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-006" }], tam: 1.0, fondo: 0.713 },
  { id: "charola-moteada", nombre: "Charola moteada", marca: "Casa 8", categoria: "Decoración y organización", variantes: [{ sku: "CO-008" }], tam: 1.0, fondo: 0.995 },
  { id: "hebilla-azul-morado-iridiscente", nombre: "Hebilla azul-morado iridiscente", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-010" }], tam: 0.75, fondo: 0.83 },
  { id: "vertebral-chain", nombre: "Vertebral chain", marca: "En_ro", categoria: "Joyería", variantes: [{ sku: "EN-001", talla: "13" }, { sku: "EN-002", talla: "11" }], tam: 0.85, fondo: 0.989 },
  { id: "lampara-de-piso-parakata", nombre: "Lámpara de piso Parakata", marca: "Paralelo Mexicano", categoria: "Iluminación", variantes: [{ sku: "PM-003" }], tam: 1.15, fondo: 0.983 },
  { id: "cocina-de-oaxaca", nombre: "Cocina de Oaxaca", marca: "Novo Editorial", categoria: "Libros y revistas", variantes: [{ sku: "NE-004" }], tam: 0.9, fondo: 0.832 },
  { id: "diablo-mask-pendant", nombre: "Diablo Mask Pendant", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-004" }], tam: 0.7, fondo: 0.935 },
  { id: "taza-toronto-chica-azul-cometa", nombre: "Taza Toronto chica azul cometa", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-013" }], tam: 0.7, fondo: 0.771 },
  { id: "cinturon-morado-azul", nombre: "Cinturón morado/azul", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-004", talla: "L" }], tam: 0.85, fondo: 0.875 },
  { id: "lampara-pe-azul-marino", nombre: "Lámpara Pe azul marino", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-004" }], tam: 1.0, fondo: 0.944 },
  { id: "jabonera-moteada", nombre: "Jabonera moteada", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-012" }], tam: 0.85, fondo: 0.796 },
  { id: "room-spray-soliflor", nombre: "Room spray Soliflor", marca: "Laguna Cyprien", categoria: "Velas y aromas", variantes: [{ sku: "LC-003" }], tam: 0.8, fondo: 0.945 },
  { id: "hebilla-negra-con-dos-aguilas-doradas", nombre: "Hebilla negra con dos águilas doradas", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-011" }], tam: 0.75, fondo: 0.832 },
  { id: "vaso-rojo-tomate", nombre: "Vaso rojo tomate", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-001" }], tam: 0.8, fondo: 0.884 },
  { id: "paso-largo", nombre: "Sofá Paso largo", marca: "ikpali studio", categoria: "Mobiliario", variantes: [], precioFijo: 103240, tam: 1.15, fondo: 0.755 },
  { id: "vela-jamaica", nombre: "Vela Jamaica", marca: "Río Estudio", categoria: "Velas y aromas", variantes: [{ sku: "RE-001" }], tam: 0.85, fondo: 0.831 },
  { id: "mesa-itztepetl", nombre: "Mesa Itztepetl", marca: "Estebanez Studio", categoria: "Mobiliario", variantes: [{ sku: "ES-006" }], tam: 1.15, fondo: 0.939 },
  { id: "cinturon-verde-azul", nombre: "Cinturón verde/azul", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-006", talla: "S" }], tam: 0.85, fondo: 0.875 },
  { id: "set-de-bano-moteado", nombre: "Set de baño moteado", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [], tam: 1.0, fondo: 0.866 },
  { id: "rosary-bracelet", nombre: "Rosary Bracelet", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-005" }], tam: 0.8, fondo: 0.912 },
  { id: "obsidiana-002", nombre: "Revista Obsidiana 002 · Armando Salas", marca: "Obsidiana", categoria: "Libros y revistas", variantes: [{ sku: "OB-002" }], tam: 0.8, fondo: 0.93 },
  { id: "jarra-rojo-tomate", nombre: "Jarra rojo tomate", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-010" }], tam: 1.0, fondo: 0.872 },
  { id: "lampara-pe-blanca", nombre: "Lámpara Pe blanca", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-006" }], tam: 1.0, fondo: 0.945 },
  { id: "hebilla-morada-con-crochet-blanco", nombre: "Hebilla morada con crochet blanco", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-012" }], tam: 0.75, fondo: 0.837 },
  { id: "aceite-hidratante-neroli-y-bergamota", nombre: "Aceite hidratante Neroli y bergamota", marca: "Laguna Cyprien", categoria: "Baño y cuidado personal", variantes: [{ sku: "LC-006" }], tam: 0.8, fondo: 0.97 },
  { id: "vaso-moteado", nombre: "Vaso moteado", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-005" }], tam: 0.8, fondo: 0.933 },
  { id: "plato-rojo-tomate", nombre: "Plato rojo tomate", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-005" }], tam: 1.0, fondo: 0.714 },
  { id: "cinturon-verde-morado", nombre: "Cinturón verde/morado", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-005", talla: "S" }], tam: 0.85, fondo: 0.875 },
  { id: "zitlala-tiger-pendant", nombre: "Zitlala Tiger Pendant plata", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-001" }], tam: 0.7, fondo: 0.93 },
  { id: "tercer-molar", nombre: "Tercer molar", marca: "En_ro", categoria: "Joyería", variantes: [{ sku: "EN-003", talla: "L" }, { sku: "EN-004", talla: "S" }], tam: 0.65, fondo: 0.918 },
  { id: "portalibros-kuini", nombre: "Portalibros Kuini", marca: "Paralelo Mexicano", categoria: "Decoración y organización", variantes: [{ sku: "PM-004" }], tam: 0.95, fondo: 0.927 },
  { id: "estado-de-hongos", nombre: "Estado de hongos", marca: "Novo Editorial", categoria: "Libros y revistas", variantes: [{ sku: "NE-003" }], tam: 0.9, fondo: 0.95 },
  { id: "hebilla-verde-oscuro-con-dos-gallos", nombre: "Hebilla verde oscuro con dos gallos", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-013" }], tam: 0.75, fondo: 0.829 },
  { id: "botella-negra", nombre: "Botella negra", marca: "Casa 8", categoria: "Mesa", variantes: [{ sku: "CO-002" }], tam: 1.05, fondo: 0.977 },
  { id: "lampara-pe-roja", nombre: "Lámpara Pe roja", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-005" }], tam: 1.0, fondo: 0.943 },
  { id: "taza-toronto-chica-verde-rana", nombre: "Taza Toronto chica verde rana", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-015" }], tam: 0.7, fondo: 0.774 },
  { id: "vasija-baakel-molcajete", nombre: "Vasija Baakel (molcajete)", marca: "Estebanez Studio", categoria: "Decoración y organización", variantes: [{ sku: "ES-005" }], tam: 0.95, fondo: 0.848 },
  { id: "cinturon-pelo-verde-olivo", nombre: "Cinturón pelo verde olivo", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-007", talla: "S" }], tam: 0.85, fondo: 0.875 },
  { id: "obsidiana-003", nombre: "Revista Obsidiana 003 · Antonia Valentina", marca: "Obsidiana", categoria: "Libros y revistas", variantes: [{ sku: "OB-003" }], tam: 0.8, fondo: 0.93 },
  { id: "perfume-textil-fica-folia-473", nombre: "Perfume textil Fica folia 473 ml", marca: "Laguna Cyprien", categoria: "Velas y aromas", variantes: [{ sku: "LC-005" }], tam: 1.0, fondo: 0.97 },
  { id: "chilapa-tiger-pendant-mini", nombre: "Chilapa Tiger Pendant mini", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-010" }], tam: 0.5, fondo: 0.945 },
  { id: "charola-negra", nombre: "Charola negra", marca: "Casa 8", categoria: "Decoración y organización", variantes: [{ sku: "CO-007" }], tam: 1.0, fondo: 0.997 },
  { id: "vaso-verde-bosque", nombre: "Vaso verde bosque", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-002" }], tam: 0.8, fondo: 0.893 },
  { id: "hebilla-carey-ambar", nombre: "Hebilla carey ámbar", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-014" }], tam: 0.75, fondo: 0.844 },
  { id: "lampara-pa-aluminio", nombre: "Lámpara Pa aluminio", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-007" }], tam: 1.0, fondo: 0.905 },
  { id: "jabonera-negra", nombre: "Jabonera negra", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-011" }], tam: 0.85, fondo: 0.768 },
  { id: "jarra-verde-bosque", nombre: "Jarra verde bosque", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-011" }], tam: 1.0, fondo: 0.875 },
  { id: "cinturon-cafe-rudo", nombre: "Cinturón café rudo", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-001", talla: "S" }], tam: 0.85, fondo: 0.875 },
  { id: "rosary-necklace", nombre: "Rosary Necklace", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-006" }], tam: 0.9, fondo: 0.976 },
  { id: "crema-hidratante-album-botanico", nombre: "Crema hidratante Álbum botánico", marca: "Laguna Cyprien", categoria: "Baño y cuidado personal", variantes: [{ sku: "LC-007" }], tam: 0.7, fondo: 0.97 },
  { id: "vela-eek-chica", nombre: "Vela Eek chica", marca: "Estebanez Studio", categoria: "Velas y aromas", variantes: [{ sku: "ES-003" }], tam: 1.05, fondo: 0.771 },
  { id: "hebilla-rosa-rojo-y-dorado", nombre: "Hebilla rosa, rojo y dorado", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-015" }], tam: 0.75, fondo: 0.829 },
  { id: "obsidiana-004", nombre: "Revista Obsidiana 004 · Colette Urbajtel", marca: "Obsidiana", categoria: "Libros y revistas", variantes: [{ sku: "OB-004" }], tam: 0.8, fondo: 0.93 },
  { id: "plato-verde-bosque", nombre: "Plato verde bosque", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-004" }], tam: 1.0, fondo: 0.716 },
  { id: "primer-molar", nombre: "Primer molar", marca: "En_ro", categoria: "Joyería", variantes: [{ sku: "EN-005" }], tam: 0.6, fondo: 0.912 },
  { id: "set-de-bano-negro", nombre: "Set de baño negro", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [], tam: 1.0, fondo: 0.854 },
  { id: "cinturon-negro", nombre: "Cinturón negro", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-008", talla: "S" }], tam: 0.85, fondo: 0.875 },
  { id: "lampara-pa-blanca", nombre: "Lámpara Pa blanca", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-001" }], tam: 1.0, fondo: 0.906 },
  { id: "servilletero-papatzoa-taupe", nombre: "Servilletero Papatzoa taupe", marca: "Paralelo Mexicano", categoria: "Mesa", variantes: [{ sku: "PM-001" }], tam: 0.9, fondo: 0.824 },
  { id: "la-republica-democratica-del-cerdo", nombre: "La República Democrática del Cerdo", marca: "Novo Editorial", categoria: "Libros y revistas", variantes: [{ sku: "NE-001" }], tam: 0.9, fondo: 0.879 },
  { id: "zitlala-tiger-pendant-bronce", nombre: "Zitlala Tiger Pendant bronce", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-011" }], tam: 0.7, fondo: 0.93 },
  { id: "taza-toronto-grande-azul-cometa", nombre: "Taza Toronto grande azul cometa", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-014" }], tam: 0.8, fondo: 0.769 },
  { id: "hebilla-cobre-con-crochet-blanco", nombre: "Hebilla cobre con crochet blanco", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-016" }], tam: 0.75, fondo: 0.827 },
  { id: "vaso-negro", nombre: "Vaso negro", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-004" }], tam: 0.8, fondo: 0.934 },
  { id: "jabon-cubo-grande", nombre: "Jabón cubo grande", marca: "Laguna Cyprien", categoria: "Baño y cuidado personal", variantes: [{ sku: "LC-002" }], tam: 0.7, fondo: 0.892 },
  { id: "pecho-de-arena", nombre: "Sillón Pecho de arena", marca: "ikpali studio", categoria: "Mobiliario", variantes: [], precioFijo: 37120, tam: 1.0, fondo: 0.93 },
  { id: "hebilla-naranja-con-gallo-plateado", nombre: "Hebilla naranja con gallo plateado", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-017" }], tam: 0.75, fondo: 0.834 },
  { id: "vaso-azul-nube", nombre: "Vaso azul nube", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-003" }], tam: 0.8, fondo: 0.901 },
  { id: "lampara-pa-roja", nombre: "Lámpara Pa roja", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-003" }], tam: 1.0, fondo: 0.863 },
  { id: "vela-ocote", nombre: "Vela Ocote", marca: "Río Estudio", categoria: "Velas y aromas", variantes: [{ sku: "RE-001" }], tam: 0.85, fondo: 0.875 },
  { id: "vela-eek-grande", nombre: "Vela Eek grande", marca: "Estebanez Studio", categoria: "Velas y aromas", variantes: [{ sku: "ES-004" }], tam: 1.15, fondo: 0.878 },
  { id: "hebilla-azul-marino-con-pluma", nombre: "Hebilla azul marino con pluma", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-018" }], tam: 0.75, fondo: 0.828 },
  { id: "botella-terracota", nombre: "Botella terracota", marca: "Casa 8", categoria: "Mesa", variantes: [{ sku: "CO-003" }], tam: 1.05, fondo: 0.975 },
  { id: "zitlala-tiger-pendant-mini-bronce", nombre: "Zitlala Tiger Pendant mini bronce", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-012" }], tam: 0.55, fondo: 0.769 },
  { id: "obsidiana-005", nombre: "Revista Obsidiana 005 · Alexis Landín", marca: "Obsidiana", categoria: "Libros y revistas", variantes: [{ sku: "OB-005" }], tam: 0.8, fondo: 0.93 },
  { id: "plato-hondo-azul-nube", nombre: "Plato hondo azul nube", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-009" }], tam: 0.9, fondo: 0.735 },
  { id: "hebilla-carey-oscuro", nombre: "Hebilla carey oscuro", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-019" }], tam: 0.75, fondo: 0.835 },
  { id: "room-spray-fica-folia", nombre: "Room spray Fica folia", marca: "Laguna Cyprien", categoria: "Velas y aromas", variantes: [{ sku: "LC-004" }], tam: 0.8, fondo: 0.967 },
  { id: "vaso-liso-moteado", nombre: "Vaso liso moteado", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-010" }], tam: 0.8, fondo: 0.932 },
  { id: "lampara-changarro-amarilla", nombre: "Lámpara Changarro amarilla", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-009" }], tam: 1.0, fondo: 0.963 },
  { id: "hebilla-vino-con-herraduras", nombre: "Hebilla vino con herraduras", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-020" }], tam: 0.75, fondo: 0.832 },
  { id: "taza-toronto-grande-verde-rana", nombre: "Taza Toronto grande verde rana", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-016" }], tam: 0.8, fondo: 0.787 },
  { id: "zitlala-tiger-pendant-mini", nombre: "Zitlala Tiger Pendant mini plata", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-003" }], tam: 0.55, fondo: 0.769 },
  { id: "vertebral-chain-eslabon", nombre: "Vertebral chain, eslabón", marca: "En_ro", categoria: "Joyería", variantes: [{ sku: "EN-001", talla: "13" }, { sku: "EN-002", talla: "11" }], tam: 0.6, fondo: 0.981 },
  { id: "portalibros-yakata", nombre: "Portalibros Yakata", marca: "Paralelo Mexicano", categoria: "Decoración y organización", variantes: [{ sku: "PM-002" }], tam: 0.9, fondo: 0.813 },
  { id: "que-viva-el-pulque", nombre: "¡Que viva el pulque!", marca: "Novo Editorial", categoria: "Libros y revistas", variantes: [{ sku: "NE-002" }], tam: 0.9, fondo: 0.95 },
  { id: "hebilla-ambar-con-herraduras", nombre: "Hebilla ámbar con herraduras", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-021" }], tam: 0.75, fondo: 0.832 },
  { id: "vaso-liso-negro", nombre: "Vaso liso negro", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-009" }], tam: 0.8, fondo: 0.931 },
  { id: "plato-hondo-rojo-tomate", nombre: "Plato hondo rojo tomate", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-008" }], tam: 0.9, fondo: 0.734 },
  { id: "vela-poctapoc-chica", nombre: "Vela Poctapoc chica", marca: "Estebanez Studio", categoria: "Velas y aromas", variantes: [{ sku: "ES-001" }], tam: 1.0, fondo: 0.876 },
  { id: "obsidiana-006", nombre: "Revista Obsidiana 006 · B. Traven", marca: "Obsidiana", categoria: "Libros y revistas", variantes: [{ sku: "OB-006" }], tam: 0.8, fondo: 0.93 },
  { id: "hebilla-rojiza-con-rifles-y-corneta", nombre: "Hebilla rojiza con rifles y corneta", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-022" }], tam: 0.75, fondo: 0.828 },
  { id: "aceite-aromatico-brisa-cidre", nombre: "Aceite aromático Brisa Cidre", marca: "Laguna Cyprien", categoria: "Velas y aromas", variantes: [{ sku: "LC-008" }], tam: 0.6, fondo: 0.97 },
  { id: "lampara-pa-azul", nombre: "Lámpara Pa azul", marca: "buRRo", categoria: "Iluminación", variantes: [{ sku: "BR-002" }], tam: 1.0, fondo: 0.85 },
  { id: "zitlala-tiger-ring", nombre: "Zitlala Tiger Ring", marca: "Estella Williams", categoria: "Joyería", variantes: [{ sku: "EW-007", talla: "7" }, { sku: "EW-009", talla: "8" }, { sku: "EW-008", talla: "10" }], tam: 0.65, fondo: 0.831 },
  { id: "vaso-terracota", nombre: "Vaso terracota", marca: "Casa 8", categoria: "Baño y cuidado personal", variantes: [{ sku: "CO-006" }], tam: 0.8, fondo: 0.939 },
  { id: "plato-hondo-verde-bosque", nombre: "Plato hondo verde bosque", marca: "Mot", categoria: "Mesa", variantes: [{ sku: "MT-007" }], tam: 0.9, fondo: 0.735 },
  { id: "hebilla-plateada-con-mariposa", nombre: "Hebilla plateada con mariposa", marca: "Kmy", categoria: "Accesorios", variantes: [{ sku: "KM-023" }], tam: 0.75, fondo: 0.831 },
];

// Orden de la barra de categorías.
export const CATEGORIAS = [
  "Mesa",
  "Iluminación",
  "Mobiliario",
  "Decoración y organización",
  "Velas y aromas",
  "Baño y cuidado personal",
  "Joyería",
  "Accesorios",
  "Libros y revistas",
];

// Modelos que vienen en varios colores: [marca, nombre del modelo]. El color es
// lo que le sigue al modelo en el nombre ("Jarra azul nube" → "azul nube").
// Los modelos más largos van primero ("Plato hondo" antes que "Plato").
const MODELOS: [string, string][] = [
  ["Mot", "Jarra"],
  ["Mot", "Plato hondo"],
  ["Mot", "Plato"],
  ["Mot", "Vaso"],
  ["Mot", "Taza Toronto chica"],
  ["Mot", "Taza Toronto grande"],
  ["Casa 8", "Botella"],
  ["Casa 8", "Charola"],
  ["Casa 8", "Jabonera"],
  ["Casa 8", "Set de baño"],
  ["Casa 8", "Vaso liso"],
  ["Casa 8", "Vaso"],
  ["buRRo", "Lámpara Pe"],
  ["buRRo", "Lámpara Pa"],
  ["Estella Williams", "Zitlala Tiger Pendant mini"],
  ["Estella Williams", "Zitlala Tiger Pendant"],
  ["Kmy", "Cinturón"],
];

export const PRODUCTOS: Producto[] = LISTA.map((p) => {
  const m = MODELOS.find(([marca, modelo]) => p.marca === marca && p.nombre.startsWith(`${modelo} `));
  return {
    ...p,
    ...(m ? { modelo: `${m[0]} · ${m[1]}`, color: p.nombre.slice(m[1].length + 1) } : {}),
    src: `/productos/${p.id}-800.webp`,
    srcGrande: `/productos/${p.id}-1600.webp`,
  };
});

// Índices de las piezas del mismo modelo (incluida ella), en el orden del catálogo.
export const coloresDe = (p: Producto) =>
  p.modelo ? PRODUCTOS.map((x, i) => (x.modelo === p.modelo ? i : -1)).filter((i) => i >= 0) : [];

// Inventario al publicar (13 nov 2026). Lo reemplaza lo que responda el admin.
export const RESPALDO: Inventario = {
  "BR-001": { precio: 1220, disponible: 3, estado: "disponible" },
  "BR-002": { precio: 1220, disponible: 3, estado: "disponible" },
  "BR-003": { precio: 1220, disponible: 3, estado: "disponible" },
  "BR-004": { precio: 1220, disponible: 3, estado: "disponible" },
  "BR-005": { precio: 1220, disponible: 3, estado: "disponible" },
  "BR-006": { precio: 1220, disponible: 3, estado: "disponible" },
  "BR-007": { precio: 2150, disponible: 2, estado: "disponible" },
  "BR-009": { precio: 2950, disponible: 1, estado: "disponible" },
  "BR-008": { precio: 2150, disponible: 2, estado: "disponible" },
  "CO-001": { precio: null, disponible: 2, estado: "disponible" },
  "CO-002": { precio: null, disponible: 2, estado: "disponible" },
  "CO-003": { precio: null, disponible: 1, estado: "disponible" },
  "CO-004": { precio: null, disponible: 2, estado: "disponible" },
  "CO-005": { precio: null, disponible: 2, estado: "disponible" },
  "CO-006": { precio: null, disponible: 1, estado: "disponible" },
  "CO-007": { precio: null, disponible: 1, estado: "disponible" },
  "CO-008": { precio: null, disponible: 1, estado: "disponible" },
  "CO-009": { precio: null, disponible: 1, estado: "disponible" },
  "CO-010": { precio: null, disponible: 2, estado: "disponible" },
  "CO-011": { precio: null, disponible: 1, estado: "disponible" },
  "CO-012": { precio: null, disponible: 1, estado: "disponible" },
  "EN-001": { precio: 14850, disponible: 1, estado: "disponible" },
  "EN-002": { precio: 13250, disponible: 1, estado: "disponible" },
  "EN-003": { precio: 8050, disponible: 1, estado: "disponible" },
  "EN-004": { precio: 6250, disponible: 1, estado: "disponible" },
  "EN-005": { precio: 4240, disponible: 1, estado: "disponible" },
  "ES-001": { precio: 2600, disponible: 1, estado: "disponible" },
  "ES-002": { precio: 2000, disponible: 1, estado: "disponible" },
  "ES-003": { precio: 2000, disponible: 1, estado: "disponible" },
  "ES-004": { precio: 2900, disponible: 1, estado: "disponible" },
  "ES-005": { precio: 2165, disponible: 1, estado: "disponible" },
  "ES-006": { precio: 13000, disponible: 1, estado: "disponible" },
  "EW-001": { precio: 3250, disponible: 0, estado: "agotado" },
  "EW-002": { precio: 4500, disponible: 1, estado: "disponible" },
  "EW-003": { precio: 2405, disponible: 1, estado: "disponible" },
  "EW-004": { precio: 4500, disponible: 1, estado: "disponible" },
  "EW-005": { precio: 2850, disponible: 1, estado: "disponible" },
  "EW-006": { precio: 4500, disponible: 1, estado: "disponible" },
  "EW-007": { precio: 3250, disponible: 1, estado: "disponible" },
  "EW-008": { precio: 3250, disponible: 1, estado: "disponible" },
  "EW-009": { precio: 3250, disponible: 1, estado: "disponible" },
  "KM-009": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-010": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-011": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-012": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-013": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-014": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-015": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-016": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-017": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-018": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-019": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-020": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-021": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-022": { precio: 2300, disponible: 1, estado: "disponible" },
  "KM-023": { precio: 2300, disponible: 1, estado: "disponible" },
  "LC-001": { precio: 100, disponible: 5, estado: "disponible" },
  "LC-002": { precio: 250, disponible: 5, estado: "disponible" },
  "LC-003": { precio: 260, disponible: 2, estado: "disponible" },
  "LC-004": { precio: 260, disponible: 0, estado: "agotado" },
  "MT-001": { precio: 550, disponible: 2, estado: "disponible" },
  "MT-002": { precio: 550, disponible: 2, estado: "disponible" },
  "MT-003": { precio: 550, disponible: 2, estado: "disponible" },
  "MT-004": { precio: 610, disponible: 2, estado: "disponible" },
  "MT-005": { precio: 610, disponible: 2, estado: "disponible" },
  "MT-006": { precio: 610, disponible: 2, estado: "disponible" },
  "MT-007": { precio: 620, disponible: 2, estado: "disponible" },
  "MT-008": { precio: 620, disponible: 2, estado: "disponible" },
  "MT-009": { precio: 620, disponible: 2, estado: "disponible" },
  "MT-010": { precio: 1600, disponible: 2, estado: "disponible" },
  "MT-011": { precio: 1600, disponible: 2, estado: "disponible" },
  "MT-012": { precio: 1600, disponible: 2, estado: "disponible" },
  "MT-013": { precio: 490, disponible: 1, estado: "disponible" },
  "MT-014": { precio: 560, disponible: 1, estado: "disponible" },
  "MT-015": { precio: 490, disponible: 1, estado: "disponible" },
  "MT-016": { precio: 560, disponible: 1, estado: "disponible" },
  "PM-001": { precio: 3249, disponible: 1, estado: "disponible" },
  "PM-002": { precio: 3049, disponible: 1, estado: "disponible" },
  "PM-003": { precio: 29450, disponible: 1, estado: "disponible" },
  "PM-004": { precio: 5999, disponible: 1, estado: "disponible" },
  "RE-001": { precio: null, disponible: 4, estado: "disponible" },
};

// Precio y existencias de una variante, o de la pieza completa si tiene varias.
export function estadoDe(p: Producto, inv: Inventario, sku?: string) {
  const vs = sku ? p.variantes.filter((v) => v.sku === sku) : p.variantes;
  const filas = vs.map((v) => inv[v.sku]).filter(Boolean);
  if (!filas.length) return { precio: p.precioFijo ?? null, disponible: null as number | null, estado: "disponible" as EstadoInv };
  const disponible = filas.reduce((s, f) => s + f.disponible, 0);
  const precios = filas.map((f) => f.precio).filter((x): x is number => x !== null);
  const estado: EstadoInv = disponible <= 0 ? "agotado" : filas.some((f) => f.estado === "bajo") && filas.every((f) => f.estado !== "disponible") ? "bajo" : "disponible";
  return { precio: precios.length ? Math.min(...precios) : null, disponible, estado };
}

export const formatoPrecio = (precio: number | null) =>
  precio === null ? "precio por confirmar" : `$${precio.toLocaleString("es-MX")} MXN`;

// "última pieza", "quedan 2" o "agotado"; nada si hay de sobra.
export const avisoExistencias = (estado: EstadoInv, disponible: number | null) =>
  estado === "agotado" ? "agotado" : estado === "bajo" ? (disponible === 1 ? "última pieza" : `quedan ${disponible}`) : "";

// Datos del sitio. Lo que está entre corchetes falta confirmar.
export const SITIO = {
  nombre: "Piso ikpali",
  direccion: "Lafayette 64, Anzures",
  ciudad: "Ciudad de México",
  dentroDe: "Dentro de Fayet",
  horario: "", // vacío = no se muestra
  email: "hola@pisoikpali.com",
  whatsapp: "525513539160", // Nathalia. Solo dígitos con lada del país.
  instagram: "piso.ikpali",
};

// Link a WhatsApp con el mensaje ya escrito.
export const linkWhatsApp = (texto: string) => `https://wa.me/${SITIO.whatsapp}?text=${encodeURIComponent(texto)}`;

// Una pieza en el carrito: producto + talla (SKU) + cuántas.
export type Linea = { id: string; sku?: string; cantidad: number };
export const claveLinea = (l: { id: string; sku?: string }) => `${l.id}|${l.sku ?? ""}`;

const descripcion = (p: Producto, sku?: string) => {
  const talla = p.variantes.find((v) => v.sku === sku)?.talla;
  return `${p.nombre}${talla ? `, talla ${talla}` : ""} (${p.marca})`;
};

export function mensajePieza(p: Producto, inv: Inventario, sku?: string) {
  const { precio, estado } = estadoDe(p, inv, sku);
  if (estado === "agotado") return `Hola, ¿me avisan si vuelve esta pieza de Piso ikpali? ${descripcion(p, sku)}.`;
  return `Hola, me interesa esta pieza de Piso ikpali: ${descripcion(p, sku)}${precio === null ? "" : `, ${formatoPrecio(precio)}`}.`;
}

export function mensajeCarrito(lineas: Linea[], inv: Inventario) {
  let total = 0;
  let completo = true;
  const filas = lineas.flatMap((l) => {
    const p = PRODUCTOS.find((x) => x.id === l.id);
    if (!p) return [];
    const { precio } = estadoDe(p, inv, l.sku);
    if (precio === null) completo = false;
    else total += precio * l.cantidad;
    return [`${l.cantidad} × ${descripcion(p, l.sku)}${precio === null ? ", precio por confirmar" : `, ${formatoPrecio(precio)}`}`];
  });
  return `Hola, quiero estas piezas de Piso ikpali:\n\n${filas.join("\n")}${completo && filas.length > 1 ? `\n\nTotal: ${formatoPrecio(total)}` : ""}`;
}
