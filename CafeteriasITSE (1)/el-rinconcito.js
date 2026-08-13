/* Productos de El Rinconcito */
const productosElRinconcito = [
  // ----- DESAYUNO Y COMIDAS -----
  { id: "rc1", nombre: "Derretido", precio: 0.75, categoria: "Desayunos", imagen: "https://macchiatopanama.com/wp-content/uploads/2023/07/Derretido-de-Jamon-y-Queso.png" },
  { id: "rc2", nombre: "Emparedado de jamón y queso", precio: 2.00, categoria: "Desayunos", imagen: "https://comedera.com/wp-content/uploads/sites/9/2021/03/sandwich-de-jamon-y-queso.jpg" },
  { id: "rc3", nombre: "Wrap de huevo", precio: 2.00, categoria: "Desayunos", imagen: "https://images.aws.nestle.recipes/original/2024_10_28T08_34_32_badun_images.badun.es_wraps_con_huevos_revueltos_rucula_y_tomate.jpg" },
  { id: "rc4", nombre: "Waffle con Nutella y banana", precio: 2.00, categoria: "Desayunos", imagen: "https://aperfectfeast.com/wp-content/uploads/2023/05/IMG-5095-1-scaled.jpg" },
  { id: "rc5", nombre: "Waffle con huevo revuelto y salchicha", precio: 2.75, categoria: "Desayunos", imagen: "https://media.cocinavital.mx/2021/04/waffles-de-huevo-frito-y-salchichas-recetas.jpg" },
  { id: "rc6", nombre: "Tostada francesa con omelette", precio: 2.75, categoria: "Desayunos", imagen: "https://www.lechedeflorida.com/file/267/French-Toast-Omelet-Sandwich-web.png" },

  // ----- ALMUERZO Y PLATOS -----
  { id: "rc7", nombre: "Wrap de pollo", precio: 2.75, categoria: "Comidas", imagen: "https://resuelveconbimbo-com-v2-assets.s3.amazonaws.com/s3fs-public/2024-01/Banner%20Desktop_Wrap%20de%20Pollo.webp?VersionId=Gi5bWLFSfFnCTn80o5DrZEklPfhs8l3q" },
  { id: "rc9", nombre: "Emparedado italiano", precio: 2.75, categoria: "Comidas", imagen: "https://resuelveconbimbo-com-v2-assets.s3.amazonaws.com/s3fs-public/2024-04/Banner%20Desktop_Sandwich-Italiano.webp?VersionId=vO50bE1mKTZQzAjejXlY7Ye.W6Ctth9C" },
  { id: "rc10", nombre: "Emparedado de jamón y queso", precio: 2.00, categoria: "Comidas", imagen: "https://comedera.com/wp-content/uploads/sites/9/2021/03/sandwich-de-jamon-y-queso.jpg" },
  { id: "rc11", nombre: "Rincón Burger", precio: 4.00, categoria: "Comidas", imagen: "https://tb-static.uber.com/prod/image-proc/processed_images/c2a7649ad7f08156dd7bd805bdf225c4/30be7d11a3ed6f6183354d1933fbb6c7.jpeg" },
  { id: "rc12", nombre: "Hot Dog", precio: 2.50, categoria: "Comidas", imagen: "https://imag.bonviveur.com/hot-dog.jpg" },
  { id: "rc13", nombre: "Chicken Tenders con papas", precio: 3.00, categoria: "Comidas", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
  { id: "rc14", nombre: "Club Sandwich", precio: 4.50, categoria: "Comidas", imagen: "https://thumbs.dreamstime.com/b/club-sandwich-y-cola-s%C3%A1ndwich-vaso-de-bebida-con-hielo-comida-r%C3%A1pida-para-llevar-220300534.jpg" },
  { id: "rc15", nombre: "Salchipapa", precio: 3.50, categoria: "Comidas", imagen: "https://i0.wp.com/lacocinalatina.club/wp-content/uploads/2020/10/Salchipapas-Colombianas.jpg?fit=700,394&ssl=1" },

  // ----- BATIDOS Y SMOOTHIES -----
  { id: "rc16", nombre: "Batido de Conflake", precio: 1.50, categoria: "Batidos", imagen: "https://d1uz88p17r663j.cloudfront.net/original/36d01ef99404b00f4ecc571d2066879e_Bebida_Batido-de-Corn-Flakes_abril-4020-1.png" },
  { id: "rc17", nombre: "Batido de Melocotón", precio: 1.50, categoria: "Batidos", imagen: "https://d1uz88p17r663j.cloudfront.net/original/845c8dfcb80a4d17956b2b6c6c343969_batido-de-melocot%C3%B3n-y-avena.png" },
  { id: "rc18", nombre: "Batido de Guineo", precio: 1.50, categoria: "Batidos", imagen: "https://imag.bonviveur.com/batido-de-platano-foto-cerca.jpg" },
  { id: "rc19", nombre: "Mangonada 12oz", precio: 2.75, categoria: "Batidos", imagen: "https://www.isabeleats.com/wp-content/uploads/2025/04/mangonada-recipe-25-small-9.jpg" },
  { id: "rc20", nombre: "Smoothie de Frutos Rojos 12oz", precio: 2.75, categoria: "Batidos", imagen: "https://recetasdecocina.elmundo.es/wp-content/uploads/2025/07/smoothie-de-frutos-rojos.jpg" },
  { id: "rc21", nombre: "Milkshake de fresa 12oz", precio: 2.50, categoria: "Batidos", imagen: "https://enrilemoine.com/wp-content/uploads/2014/09/Batido-de-fresas-y-avena-SAVOIR-FAIRE-by-enrilemoine-scaled.webp" },
  { id: "rc22", nombre: "Milkshake de oreo 12oz", precio: 2.50, categoria: "Batidos", imagen: "https://saltandbaker.com/wp-content/uploads/2020/12/oreo-milkshake-recipe.jpg" },

  // ----- BEBIDAS FRÍAS Y JUGOS -----
  { id: "rc23", nombre: "Café frío 12oz", precio: 1.75, categoria: "Bebidas", imagen: "https://www.finedininglovers.es/sites/default/files/styles/1_1_768x768/public/recipe_content_images/cafe%CC%81-helado%C2%A9iStock.jpg.webp?itok=hAaOCtwF" },
  { id: "rc24", nombre: "Frappé de café 12oz", precio: 2.50, categoria: "Bebidas", imagen: "https://imag.bonviveur.com/degustando-cafe-frappe.jpg" },
  { id: "rc25", nombre: "Soda", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
  { id: "rc26", nombre: "Jugo", precio: 0.50, categoria: "Bebidas", imagen: "https://distribuidorairispanama.com/wp-content/uploads/2021/03/IMG_1872-600x800.jpg" },
  { id: "rc27", nombre: "Agua / Aguas Cielo", precio: 1.00, categoria: "Bebidas", imagen: "https://sanjosedepuembo.com/guestservice/wp-content/uploads/2020/06/40380961-01-BASEIMAGE-Midres.jpg" },
  { id: "rc28", nombre: "Limón con raspadura", precio: 1.50, categoria: "Bebidas", imagen: "https://www.ribasmith.com/media/catalog/product/2/7/279319_2_1.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=1000&width=1250&canvas=1250:1000" },
  { id: "rc29", nombre: "Piña con hierbabuena", precio: 1.50, categoria: "Bebidas", imagen: "https://sushilight.com/wp-content/uploads/2025/05/SL-2023-754-scaled-e1746803573725.webp" },

  // ----- BEBIDAS CALIENTES -----
  { id: "rc30", nombre: "Café Negro 8oz", precio: 0.75, categoria: "Bebidas", imagen: "https://nutriscan.app/calories-nutrition/images/black-coffee-a5000.webp" },
  { id: "rc31", nombre: "Café con leche 8oz", precio: 1.00, categoria: "Bebidas", imagen: "https://imag.bonviveur.com/cafe-con-leche.jpg" },
{ id: "rc32", nombre: "Chocolate caliente 8oz", precio: 0.75, categoria: "Bebidas", imagen: "https://micocinadominicana.com/wp-content/uploads/2016/02/Chocolate-Caliente-My-Dominican-Kitchen-1-1-scaled.jpg" },
  { id: "rc33", nombre: "Té 8oz", precio: 0.50, categoria: "Bebidas", imagen: "http://teterum.com/cdn/shop/articles/extracto-de-te-blanco_a88e1aaf-224c-495f-a91a-ad8a3bb8725f.jpg?v=1675652421" },
  { id: "rc34", nombre: "Té con leche", precio: 0.75, categoria: "Bebidas", imagen: "https://www.dietfarma.com/wp-content/uploads/2017/06/te_con_leche-7b6.jpg" },

  // ----- POSTRES -----
  { id: "rc35", nombre: "Bizcocho de banana", precio: 1.75, categoria: "Postres", imagen: "https://imag.bonviveur.com/bizcocho-de-platanos-casero.jpg" },
  { id: "rc36", nombre: "Bizcocho de zanahoria", precio: 1.75, categoria: "Postres", imagen: "https://recetasdecocina.elmundo.es/wp-content/uploads/2017/03/bizcocho-de-zanahoria-receta.jpg" },
  { id: "rc37", nombre: "Bizcocho de canela", precio: 1.75, categoria: "Postres", imagen: "https://7diasdesabor.com/wp-content/uploads/2023/10/POSTRE.jpg" },
  { id: "rc38", nombre: "Donas", precio: 1.00, categoria: "Postres", imagen: "https://lecaroz.com/wp-content/uploads/2024/05/Dona-Azucarada-H-1.jpg" },
  { id: "rc39", nombre: "Helado de sundae (fresa, chocolate o caramelo)", precio: 1.75, categoria: "Postres", imagen: "https://img.magnific.com/vector-gratis/ilustracion-icono-dibujos-animados-cono-helado-concepto-icono-comida-dulce-aislado-estilo-dibujos-animados-plana_138676-2924.jpg" },

  // ----- COMBOS Y PROMOCIONES -----
  { id: "rc40", nombre: "Combo Universitario (Café 8oz/Chocolate + Emparedado)", precio: 2.75, categoria: "Combos", imagen: "http://factorynine.cl/cdn/shop/files/Factory-nine-pack-cafe-y-sandwich-promocion_2.png?v=1757524430" }
];

inicializarTienda(productosElRinconcito, "el-rinconcito");