/* Productos de Coco & Bambú */
const productosCoco = [
  { id: "cb1", nombre: "Nachos", precio: 2.75, categoria: "Comidas", imagen: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop" },
  { id: "cb2", nombre: "Quesadilla", precio: 2.5, categoria: "Comidas", imagen: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=500&auto=format&fit=crop" },
  { id: "cb3", nombre: "Hamburguesa", precio: 3.75, categoria: "Comidas", imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop" },
  { id: "cb4", nombre: "Hot Dog", precio: 2.25, categoria: "Comidas", imagen: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?w=500&auto=format&fit=crop" },
  { id: "cb5", nombre: "Siumai", precio: 2.0, categoria: "Comidas", imagen: "https://upload.wikimedia.org/wikipedia/commons/5/55/Yellow_dim_sum_in_steamer_basket.jpg" },
  { id: "cb6", nombre: "Sopa china", precio: 2.5, categoria: "Comidas", imagen: "https://walmarthn.vtexassets.com/arquivos/ids/447289/27028_01.jpg?v=638593916466000000" },
  { id: "cb7", nombre: "Derretido", precio: 2.75, categoria: "Comidas", imagen: "https://macchiatopanama.com/wp-content/uploads/2023/07/Derretido-de-Jamon-y-Queso.png" },
  { id: "cb8", nombre: "JamPao", precio: 1.75, categoria: "Comidas", imagen: "https://okdiario.com/img/2018/06/25/pan-al-vapor.jpg" },
  
  { id: "cb9", nombre: "Palomitas", precio: 1.0, categoria: "Snacks", imagen: "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=500&auto=format&fit=crop" },
  { id: "cb10", nombre: "Doritos", precio: 0.9, categoria: "Snacks", imagen: "https://media.doitcenter.com.pa/media/catalog/product/9/9/99ah282291_bqrctuxgsbjchios.jpg" },
  { id: "cb11", nombre: "Lays", precio: 0.9, categoria: "Snacks", imagen: "https://distribuidorairispanama.com/wp-content/uploads/2021/04/028400019927.jpg" },
  { id: "cb12", nombre: "Chicharrones", precio: 0.85, categoria: "Snacks", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/198477-800-800?v=639217981811700000&width=800&height=800&aspect=true" },
  
  { id: "cb13", nombre: "Galleta con chispas", precio: 1.0, categoria: "Postres", imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop" },
  { id: "cb14", nombre: "Galleta grande", precio: 1.25, categoria: "Postres", imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&auto=format&fit=crop" },
  { id: "cb15", nombre: "Bizcocho", precio: 1.5, categoria: "Postres", imagen: "https://yhoyquecomemos.com/wp-content/uploads/2025/02/bizcocho-de-yogur.webp" },
  { id: "cb16", nombre: "Donas", precio: 1.0, categoria: "Postres", imagen: "https://s3.us-east-2.amazonaws.com/mgpanel/1763137354891_8979-deliciosos-donuts-con-arreglo-de-topping-gdw.jpg" },
  { id: "cb17", nombre: "Helado", precio: 1.5, categoria: "Postres", imagen: "https://happyvegannie.com/wp-content/uploads/2024/06/helado-de-fresa-vegano-1200x1200-1.jpg" },
  { id: "cb18", nombre: "Choco Cream", precio: 1.75, categoria: "Postres", imagen: "https://danzadefogones.com/wp-content/uploads/2015/09/Batido-de-chocolate-danzadefogones.com-danzadefogones-4.jpg" },
  { id: "cb19", nombre: "Bolis", precio: 0.5, categoria: "Postres", imagen: "https://storage.googleapis.com/rec-productos/859180000337.jpg" },
  
  { id: "cb20", nombre: "Aguacielo saborizada", precio: 1.0, categoria: "Bebidas", imagen: "https://www.ayllusmarket.com/wp-content/uploads/2025/02/agua-cielo-alcalina-ph8.webp" },
  { id: "cb21", nombre: "Jugo natural", precio: 1.25, categoria: "Bebidas", imagen: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&auto=format&fit=crop" },
  { id: "cb22", nombre: "Malta", precio: 1.1, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/162319/743337001417.png?v=637896280665100000" },
  { id: "cb23", nombre: "Soda", precio: 1.0, categoria: "Bebidas", imagen: "https://superxtrapanama.vtexassets.com/arquivos/ids/156815-800-800?v=637806377019300000&width=800&height=800&aspect=true" },
  { id: "cb24", nombre: "Raptor", precio: 1.25, categoria: "Bebidas", imagen: "https://media.doitcenter.com.pa/media/catalog/product/4/3/439dr011_5d5lhuhru9ilaiwe.jpg" },
  
  { id: "cb25", nombre: "Combo: Hamburguesa + Doritos + Soda", precio: 5.5, categoria: "Combos", imagen: "https://thumbs.dreamstime.com/b/club-sandwich-y-cola-s%C3%A1ndwich-vaso-de-bebida-con-hielo-comida-r%C3%A1pida-para-llevar-220300534.jpg" },
  { id: "cb26", nombre: "Combo: Hot Dog + Papitas + Soda", precio: 4.25, categoria: "Combos", imagen: "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?w=500&auto=format&fit=crop" },
];

inicializarTienda(productosCoco, "cocobambu");