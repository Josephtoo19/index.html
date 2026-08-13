/* Productos de Pritty Kiosk */
const productosPritty = [
// ----- COMIDAS -----
{ id: "pr1", nombre: "Dona clásica", precio: 1.00, categoria: "Comidas", imagen: "https://panarte.s3.amazonaws.com/Dona_fresa_958099bb46.png" },
{ id: "pr2", nombre: "Dona azucarada", precio: 1.10, categoria: "Comidas", imagen: "https://lecaroz.com/wp-content/uploads/2024/05/Dona-Azucarada-H-1.jpg" },
{ id: "pr3", nombre: "Empanada de carne", precio: 1.25, categoria: "Comidas", imagen: "https://familiakitchen.com/wp-content/uploads/2021/09/Empanadas-open-e1631818293706-800x530.jpg" },
{ id: "pr4", nombre: "Empanada de pollo", precio: 1.25, categoria: "Comidas", imagen: "http://productosdeldia.com/cdn/shop/articles/Empanadas_de_maiz_receta.jpg?v=1740326466" },
{ id: "pr5", nombre: "Empanada de queso", precio: 1.15, categoria: "Comidas", imagen: "https://www.laylita.com/recetas/wp-content/uploads/Como-hacer-empanadas-caseras.jpg" },
{ id: "pr6", nombre: "Brochetas", precio: 2.50, categoria: "Comidas", imagen: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" },
{ id: "pr7", nombre: "Nuggets con papas", precio: 3.25, categoria: "Comidas", imagen: "https://sandersonfarms.com/wp-content/uploads/2022/09/Recipes_ChickenTenders_709x758.png" },
{ id: "pr8", nombre: "Hamburguesa", precio: 3.75, categoria: "Comidas", imagen: "https://tb-static.uber.com/prod/image-proc/processed_images/c2a7649ad7f08156dd7bd805bdf225c4/30be7d11a3ed6f6183354d1933fbb6c7.jpeg" },
// ----- SNACKS -----
{ id: "pr9", nombre: "Galletas", precio: 0.75, categoria: "Snacks", imagen: "http://www.wonderland.com.pa/cdn/shop/files/vainilla_1200x1200.png?v=1743265075" },
{ id: "pr10", nombre: "Bombón Bu", precio: 0.60, categoria: "Snacks", imagen: "https://www.wonderland.com.pa/cdn/shop/products/7702011281180__28118_principal_1000x.png?v=1646074820" },
{ id: "pr11", nombre: "Rizadas", precio: 0.85, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/4/9/495fm19071_w0gx4rily2ewxwou.jpg" },
{ id: "pr12", nombre: "Oreo", precio: 0.90, categoria: "Snacks", imagen: "https://media.velocidadcuchara.com/uploads/2020/04/19085144/BATIDO-OREO-H26-1024x768.png" },
{ id: "pr13", nombre: "Platanitos", precio: 0.75, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/99ah270911_5xnwnfbpsptr2iz4.jpg" },
// ----- DULCES -----
{ id: "pr14", nombre: "Alkas", precio: 0.35, categoria: "Dulces", imagen: "http://distribuidoraojodeagua.com/cdn/shop/files/7502230946682.jpg?v=1693085968" },
{ id: "pr15", nombre: "Locochas Sandía", precio: 0.35, categoria: "Dulces", imagen: "https://i5-mx.walmartimages.com/gr/images/product-images/img_large/00073274801930L.jpg" },
// ----- BEBIDAS -----
{ id: "pr16", nombre: "Café", precio: 1.00, categoria: "Bebidas", imagen: "https://nutriscan.app/calories-nutrition/images/black-coffee-a5000.webp" },
{ id: "pr17", nombre: "Jugo natural", precio: 1.25, categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop" },
{ id: "pr18", nombre: "Soda", precio: 1.00, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
{ id: "pr19", nombre: "Malta", precio: 1.10, categoria: "Bebidas", imagen: "https://www.cerveceria-nacional.com/sites/g/files/seuoyk1591/files/2023-10/MALTA%20355%20ML.png" },
{ id: "pr20", nombre: "Agua", precio: 0.75, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/166310/7451009770648.png?v=638012026283900000" },
{ id: "pr21", nombre: "Batido de cornflakes con guineo", precio: 2.00, categoria: "Bebidas", imagen: "https://d1uz88p17r663j.cloudfront.net/original/36d01ef99404b00f4ecc571d2066879e_Bebida_Batido-de-Corn-Flakes_abril-4020-1.png" }
];

inicializarTienda(productosPritty, "pritty");
