export default () => {
    return (

        <div className="container my-4">
            <h2>Detalles de la compra</h2>

            <div className="col col-md-6 mx-auto my-5 border p-4 rounded">
            <div className="d-flex justify-content-between p-3 px-5">

                    <h3>Producto 1</h3>
                    <div className="controls d-flex gap-4 align-items-center">
                        <div className="plus fs-3">+</div>
                        <span className="fs-4">0</span>
                        <div className="minus fs-3">-</div>
                    </div>
            </div>

            <div className="d-flex justify-content-between p-3 px-5">

                    <h3>Producto 2</h3>
                    <div className="controls d-flex gap-4 align-items-center">
                        <div className="plus fs-3">+</div>
                        <span className="fs-4">3</span>
                        <div className="minus fs-3">-</div>
                    </div>
            </div>
            </div>

        </div>
    )
}