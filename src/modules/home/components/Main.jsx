const MOCK = [
    {id:1, name: "Camisa", price: 9990, img: 'https://moss.cl/cdn/shop/files/Camisa-Oxford-cuello-italiano-Manga-Larga-Camisa-formal-manga-larga-talla-L-Gris1.jpg?v=1724420471&width=800'},
    {id:2, name: "Pantalon", price: 9990, img: 'https://images.pexels.com/photos/1346187/pexels-photo-1346187.jpeg'},
    {id:3, name: "Pantalon", price: 9990, img: 'https://chalada.cl/cdn/shop/files/mocasin-chalada-mujer-38-karl-1-negro-casual-zapatos-taco-chalada-220810_5000x.jpg?v=1753050010'},
]

export default function Main() {
    return(
    <section className="py-5">
      <div className="container">
        <h2 className="h3 mb-4">Productos destacados</h2>
        <div className="row g-4">
          {MOCK.map(p => (
            <div className="col-12 col-sm-6 col-lg-4" key={p.id}>
              <div className="card h-100 shadow-sm">
                <img src={p.img} className="card-img-top" alt={p.name} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text text-body-secondary mb-4">${p.price.toLocaleString('es-CL')}</p>
                  <button className="btn btn-outline-primary mt-auto">Agregar al carrito</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    )
}
