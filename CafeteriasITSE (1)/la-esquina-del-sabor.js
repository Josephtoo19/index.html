/* Productos de La Esquina Del Sabor */
const productosLaEsquinaDelSabor = [
  // ----- PLATOS -----
  { id: "cb1", nombre: "Hot dog", precio: 2.00, categoria: "Platos", imagen: "https://imag.bonviveur.com/hot-dog.jpg" },
{ id: "cb2", nombre: "Chile dog", precio: 2.50, categoria: "Platos", imagen: "https://hips.hearstapps.com/hmg-prod/images/chili-dog-recipe-2-68237b9b3e6e9.jpeg?crop=0.502xw%3A1.00xh%3B0.250xw%2C0&resize=1200%3A*" },
  { id: "cb4", nombre: "Salchipapas", precio: 3.00, categoria: "Platos", imagen: "https://i0.wp.com/lacocinalatina.club/wp-content/uploads/2020/10/Salchipapas-Colombianas.jpg?fit=700,394&ssl=1" },
  { id: "cb5", nombre: "Siumai (c/u)", precio: 0.50, categoria: "Platos", imagen: "https://upload.wikimedia.org/wikipedia/commons/5/55/Yellow_dim_sum_in_steamer_basket.jpg" },
  { id: "cb6", nombre: "Sopa vaso", precio: 1.00, categoria: "Platos", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/9900311_6czziajjj7uye71a.jpg" },
  { id: "cb27", nombre: "Alitas BBQ con Papitas", precio: 3.50, categoria: "Platos", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
  { id: "cb28", nombre: "Alitas BBQ con Patacones", precio: 3.50, categoria: "Platos", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
{ id: "cb29", nombre: "Costillita de Cerdo con Papitas", precio: 4.50, categoria: "Platos", imagen: "https://cdn.elcocinerocasero.com/imagen/paso-receta/1000/2020-10-20-11-36-27/churrasco-de-cerdo-al-horno-paso-6.jpeg" },

{ id: "cb30", nombre: "Costillita de Cerdo con Patacones", precio: 4.50, categoria: "Platos", imagen: "https://www.elaguajal.com/assets/img/food/154/1.jpg" },
  { id: "cb31", nombre: "Salchipapa Especial", precio: 1.50, categoria: "Platos", imagen: "https://i0.wp.com/lacocinalatina.club/wp-content/uploads/2020/10/Salchipapas-Colombianas.jpg?fit=700,394&ssl=1" },
  { id: "cb32", nombre: "Emparedado", precio: 2.50, categoria: "Platos", imagen: "https://comedera.com/wp-content/uploads/sites/9/2021/03/sandwich-de-jamon-y-queso.jpg" },

  // ----- BEBIDAS -----
  { id: "cb7", nombre: "Cafe", precio: 0.60, categoria: "Bebidas", imagen: "https://nutriscan.app/calories-nutrition/images/black-coffee-a5000.webp" },
  { id: "cb8", nombre: "Te", precio: 0.50, categoria: "Bebidas", imagen: "http://teterum.com/cdn/shop/articles/extracto-de-te-blanco_a88e1aaf-224c-495f-a91a-ad8a3bb8725f.jpg?v=1675652421" },
  { id: "cb9", nombre: "Soda", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
  { id: "cb10", nombre: "Malta", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/162319/743337001417.png?v=637896280665100000" },
  { id: "cb11", nombre: "Agua", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/166310/7451009770648.png?v=638012026283900000" },
  { id: "cb12", nombre: "Jugo", precio: 0.50, categoria: "Bebidas", imagen: "https://distribuidorairispanama.com/wp-content/uploads/2021/03/IMG_1872-600x800.jpg" },
  { id: "cb13", nombre: "Soda", precio: 0.50, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
  { id: "cb14", nombre: "Jugo en lata", precio: 1.00, categoria: "Bebidas", imagen: "https://distribuidorairispanama.com/wp-content/uploads/2021/03/IMG_1872-600x800.jpg" },
  { id: "cb15", nombre: "Jugo de frutas", precio: 1.00, categoria: "Bebidas", imagen: "https://distribuidorairispanama.com/wp-content/uploads/2021/03/IMG_1872-600x800.jpg" },

  // ----- BATIDOS -----
  { id: "cb16", nombre: "Fresa", precio: 1.75, categoria: "Batidos", imagen: "https://starbuckspr.com/wp-content/uploads/2022/12/Strawberries-Cream-Frappuccino-1024x1024.jpg" },
  { id: "cb17", nombre: "Melocoton", precio: 1.50, categoria: "Batidos", imagen: "https://d1uz88p17r663j.cloudfront.net/original/845c8dfcb80a4d17956b2b6c6c343969_batido-de-melocot%C3%B3n-y-avena.png" },
  { id: "cb18", nombre: "Piña con apio o curcuma", precio: 1.50, categoria: "Batidos", imagen: "https://sushilight.com/wp-content/uploads/2025/05/SL-2023-754-scaled-e1746803573725.webp" },
  { id: "cb33", nombre: "CornFlake", precio: 1.25, categoria: "Batidos", imagen: "https://d1uz88p17r663j.cloudfront.net/original/36d01ef99404b00f4ecc571d2066879e_Bebida_Batido-de-Corn-Flakes_abril-4020-1.png" },
  { id: "cb34", nombre: "Avena", precio: 1.25, categoria: "Batidos", imagen: "https://enrilemoine.com/wp-content/uploads/2014/09/Batido-de-fresas-y-avena-SAVOIR-FAIRE-by-enrilemoine-scaled.webp" },
  { id: "cb35", nombre: "Guineo", precio: 1.25, categoria: "Batidos", imagen: "https://imag.bonviveur.com/batido-de-platano-foto-cerca.jpg" },
  { id: "cb36", nombre: "Maracuya", precio: 1.50, categoria: "Batidos", imagen: "https://www.isabeleats.com/wp-content/uploads/2025/04/mangonada-recipe-25-small-9.jpg" },
  { id: "cb37", nombre: "Piña", precio: 1.50, categoria: "Batidos", imagen: "https://sushilight.com/wp-content/uploads/2025/05/SL-2023-754-scaled-e1746803573725.webp" },
  { id: "cb38", nombre: "Chocolate", precio: 1.50, categoria: "Batidos", imagen: "https://www.pequerecetas.com/wp-content/uploads/2020/06/batido-chocolate-con-helado.jpg" },
  { id: "cb39", nombre: "Frutos Rojos", precio: 2.00, categoria: "Batidos", imagen: "https://recetasdecocina.elmundo.es/wp-content/uploads/2025/07/smoothie-de-frutos-rojos.jpg" },
  { id: "cb40", nombre: "Oreo", precio: 2.00, categoria: "Batidos", imagen: "https://saltandbaker.com/wp-content/uploads/2020/12/oreo-milkshake-recipe.jpg" },
  { id: "cb41", nombre: "Frappé Mokaccino", precio: 2.00, categoria: "Batidos", imagen: "https://imag.bonviveur.com/degustando-cafe-frappe.jpg" },
  { id: "cb42", nombre: "Fresa con Guineo", precio: 2.00, categoria: "Batidos", imagen: "https://imag.bonviveur.com/batido-de-fresa-y-platano.jpg" },
  { id: "cb43", nombre: "Fresa con Manzana Verde", precio: 2.25, categoria: "Batidos", imagen: "https://imag.bonviveur.com/batido-de-fresa-y-platano.jpg" },
  { id: "cb44", nombre: "Limón", precio: 1.25, categoria: "Batidos", imagen: "https://www.ribasmith.com/media/catalog/product/2/7/279319_2_1.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=1000&width=1250&canvas=1250:1000" },

  // ----- HELADOS / POSTRES -----
  { id: "cb45", nombre: "Barquillo", precio: 0.75, categoria: "Postres", imagen: "https://happyvegannie.com/wp-content/uploads/2024/06/helado-de-fresa-vegano-1200x1200-1.jpg" },
  { id: "cb46", nombre: "Bolis", precio: 0.25, categoria: "Postres", imagen: "https://storage.googleapis.com/rec-productos/859180000337.jpg" },
  { id: "cb47", nombre: "Galleta de Helado", precio: 0.85, categoria: "Postres", imagen: "https://www.heladoslaitaliana.com.pa/wp-content/uploads/2017/07/shutterstock_30753172v2-copy.png" },
  { id: "cb48", nombre: "Sundae", precio: 1.75, categoria: "Postres", imagen: "https://upload.wikimedia.org/wikipedia/commons/a/ae/StrawberrySundae.jpg" },

  // ----- GOLOSINAS Y SNACKS -----
{ id: "cb19", nombre: "Galleta", precio: 0.25, categoria: "Golosinas", imagen: "https://images.aws.nestle.recipes/resized/546910e19c08ec91b3345de4f718e09a_Original_NTH_Chocolate_Chip_Cookie_1080_850.jpg" },  { id: "cb20", nombre: "Doritos", precio: 0.50, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/99ah282291_bqrctuxgsbjchios.jpg" },
  { id: "cb21", nombre: "Kachito", precio: 0.60, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/99ah270911_5xnwnfbpsptr2iz4.jpg" },
  { id: "cb22", nombre: "Picarona", precio: 0.50, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/4/9/499p71971_ubwhq4ulw2ouoaar.jpg" },
  { id: "cb23", nombre: "Rizada", precio: 0.60, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/4/9/495fm19071_w0gx4rily2ewxwou.jpg" },
  { id: "cb24", nombre: "Mafa", precio: 0.50, categoria: "Snacks", imagen: "https://pascual.com.pa/wp-content/uploads/2025/07/MAFA-1024x1024.webp" },

  // ----- COMBOS -----
  { id: "cb26", nombre: "Combo: Hot Dog + Papitas + Soda", precio: 4.25, categoria: "Combos", imagen: "https://thumbs.dreamstime.com/b/club-sandwich-y-cola-s%C3%A1ndwich-vaso-de-bebida-con-hielo-comida-r%C3%A1pida-para-llevar-220300534.jpg" },
  { id: "cb49", nombre: "Combo: Emparedado + Papitas + Soda", precio: 4.50, categoria: "Combos", imagen: "http://factorynine.cl/cdn/shop/files/Factory-nine-pack-cafe-y-sandwich-promocion_2.png?v=1757524430" }
];

inicializarTienda(productosLaEsquinaDelSabor, "la-esquina-del-sabor");