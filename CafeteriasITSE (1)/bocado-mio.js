/* Productos de Bocado Mio */
const productosBocadoMio = [
  { id: "cb1", nombre: "Hojaldres", precio: 0.50, categoria: "Desayunos", imagen: "https://www.196flavors.com/wp-content/uploads/2018/10/hojaldra-1.jpg" },
  { id: "cb3", nombre: "Empanadas de maiz", precio: 0.75, categoria: "Desayunos", imagen: "http://productosdeldia.com/cdn/shop/articles/Empanadas_de_maiz_receta.jpg?v=1740326466" },
  { id: "cb4", nombre: "Empanadas horneadas", precio: 1.00, categoria: "Desayunos", imagen: "https://www.laylita.com/recetas/wp-content/uploads/Como-hacer-empanadas-caseras.jpg" },
  { id: "cb5", nombre: "Chorizo", precio: 0.70, categoria: "Desayunos", imagen: "https://static.wixstatic.com/media/e83bde_763196fa2a2d45b0987b69fd3f96ae42~mv2.jpeg/v1/fill/w_1000,h_667,al_c,q_85,usm_0.66_1.00_0.01/e83bde_763196fa2a2d45b0987b69fd3f96ae42~mv2.jpeg" },
  { id: "cb6", nombre: "Tenders de pollo (3)", precio: 1.50, categoria: "Desayunos", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
  { id: "cb7", nombre: "Tender de pollo", precio: 0.60, categoria: "Desayunos", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
  { id: "cb8", nombre: "Salchipapa", precio: 3.50, categoria: "Almuerzos", imagen: "https://i0.wp.com/lacocinalatina.club/wp-content/uploads/2020/10/Salchipapas-Colombianas.jpg?fit=700%2C394&ssl=1" },
  { id: "cb9", nombre: "Club Sandwich + Soda", precio: 4.50, categoria: "Almuerzos", imagen: "https://thumbs.dreamstime.com/b/club-sandwich-y-cola-s%C3%A1ndwich-vaso-de-bebida-con-hielo-comida-r%C3%A1pida-para-llevar-220300534.jpg" },
  { id: "cb10", nombre: "Emparedado de Jamon y Queso", precio: 2.00, categoria: "Almuerzos", imagen: "https://macchiatopanama.com/wp-content/uploads/2023/07/Derretido-de-Jamon-y-Queso.png" },
  { id: "cb11", nombre: "Chichen Tenders", precio: 2.75, categoria: "Almuerzos", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
  { id: "cb12", nombre: "Chocolate", precio: 1.50, categoria: "Batidos", imagen: "https://danzadefogones.com/wp-content/uploads/2015/09/Batido-de-chocolate-danzadefogones.com-danzadefogones-4.jpg" },
  { id: "cb13", nombre: "Cereal", precio: 1.50, categoria: "Batidos", imagen: "https://d1uz88p17r663j.cloudfront.net/original/36d01ef99404b00f4ecc571d2066879e_Bebida_Batido-de-Corn-Flakes_abril-4020-1.png" },
  { id: "cb14", nombre: "Guineo", precio: 1.50, categoria: "Batidos", imagen: "https://imag.bonviveur.com/batido-de-platano-foto-cerca.jpg" },
  { id: "cb15", nombre: "Fresa", precio: 2.00, categoria: "Batidos", imagen: "https://enrilemoine.com/wp-content/uploads/2014/09/Batido-de-fresas-y-avena-SAVOIR-FAIRE-by-enrilemoine-scaled.webp" },
  { id: "cb17", nombre: "Super PROMO 2 hojaldres", precio: 2.50, categoria: "Desayunos", imagen: "https://www.196flavors.com/wp-content/uploads/2018/10/hojaldra-1.jpg" },
  { id: "cb18", nombre: "NUEVA Salchipapa con Pollo", precio: 4.50, categoria: "Almuerzos", imagen: "https://i.ytimg.com/vi/Ch3xxdUQ0YY/sddefault.jpg" },
  { id: "cb19", nombre: "Empanada de Pollo", precio: 1.00, categoria: "Desayunos", imagen: "http://productosdeldia.com/cdn/shop/articles/Empanadas_de_maiz_receta.jpg?v=1740326466" },
  { id: "cb20", nombre: "Empanada de Queso", precio: 1.00, categoria: "Desayunos", imagen: "https://familiakitchen.com/wp-content/uploads/2021/09/Empanadas-open-e1631818293706-800x530.jpg" },

  { id: "cb21", nombre: "Coca-Cola en lata", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
  { id: "cb22", nombre: "Fresa", precio: 1.00, categoria: "Bebidas", imagen: "https://distribuidorairispanama.com/wp-content/uploads/2021/03/IMG_1872-600x800.jpg" },
  { id: "cb23", nombre: "Piña", precio: 1.00, categoria: "Bebidas", imagen: "https://www.super99.com/media/catalog/product/2/0/20081202.png" },
  { id: "cb24", nombre: "Canada Dry", precio: 1.00, categoria: "Bebidas", imagen: "https://www.cerveceria-nacional.com/sites/g/files/seuoyk1591/files/2023-07/5-6_GINGER-ALE-lata_355ML.png" },
  { id: "cb25", nombre: "Pera", precio: 1.00, categoria: "Bebidas", imagen: "https://media.doitcenter.com.pa/media/catalog/product/4/3/439d661_olo3hlhzth7wwhqa.jpg" },
  { id: "cb26", nombre: "Soda de manzana", precio: 0.50, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156770/4504311112.png?v=637806376820370000" },

  { id: "cb27", nombre: "Soda negra", precio: 0.50, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
  { id: "cb28", nombre: "Soda de Piña", precio: 0.50, categoria: "Bebidas", imagen: "https://www.super99.com/media/catalog/product/2/0/20081202.png" },
  { id: "cb29", nombre: "Gatorade rojo (Con carrizo)", precio: 0.75, categoria: "Bebidas", imagen: "https://www.cochezycia.com/media/catalog/product/0/7/07012025211358.jpg?quality=80&fit=bounds&height=550&width=600&canvas=600%3A550" },
  { id: "cb30", nombre: "Gatorade naranja (Con carrizo)", precio: 0.75, categoria: "Bebidas", imagen: "https://arrocha.com/cdn/shop/products/product-220985.jpg?v=1666736981&width=800" },
  { id: "cb31", nombre: "Gatorade morado (Con carrizo)", precio: 0.75, categoria: "Bebidas", imagen: "https://pontupedido.com/media/catalog/products/images/2131_0_ig6RrhO.jpg" },
  { id: "cb32", nombre: "Agua embotellada", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/166310/7451009770648.png?v=638012026283900000" },
  { id: "cb33", nombre: "Big cola", precio: 1.00, categoria: "Bebidas", imagen: "https://www.ajegroup.com/aje-assets/wp-content/uploads/2020/05/Vietnam-big-cola.jpg" },

  { id: "cb34", nombre: "Sopa china", precio: 1.00, categoria: "Almuerzos", imagen: "https://walmarthn.vtexassets.com/arquivos/ids/447289/27028_01.jpg?v=638593916466000000" },
  { id: "cb35", nombre: "Doritos", precio: 0.50, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/99ah282291_bqrctuxgsbjchios.jpg" },
  { id: "cb36", nombre: "Cheetos", precio: 0.50, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/99ah445761_wkfezvhkyvqyowe8.jpg" },
];

inicializarTienda(productosBocadoMio, "bocado-mio");