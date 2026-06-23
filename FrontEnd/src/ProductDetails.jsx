import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState({});

    useEffect(() => {

        axios.get(
            `http://localhost:8080/product/${id}`
        )
        .then(res => {
            setProduct(res.data);
        });

    }, [id]);

    return (

        <>
            <Navbar />

            <div className="container mt-5">

                <div className="row">

                    <div className="col-md-5">

                        <img
                            src={product.imageUrl}
                            alt=""
                            className="img-fluid shadow rounded"
                        />

                    </div>

                    <div className="col-md-7">

                        <h2>{product.name}</h2>

                        <h3 className="text-success">
                            ₹{product.price}
                        </h3>

                        <p>
                            {product.description}
                        </p>

                        <button
                            className="btn btn-warning me-2">

                            Add To Cart

                        </button>

                        <button
                            className="btn btn-success">

                            Buy Now

                        </button>

                    </div>

                </div>

            </div>

        </>
    );
}

export default ProductDetails;