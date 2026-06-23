import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        username: "",
        password: ""
    });

    const login = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8080/user/login",
                loginData
            );

            if (response.data) {

                alert("Login Successful");

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data)
                );

                navigate("/home");

            } else {

                alert("Invalid Username or Password");
            }

        } catch (error) {

            console.log(error);
            alert("Login Failed");
        }
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-4">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center mb-4">
                                Login
                            </h2>

                            <form onSubmit={login}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Username"
                                        value={loginData.username}
                                        onChange={(e) =>
                                            setLoginData({
                                                ...loginData,
                                                username: e.target.value
                                            })
                                        }
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter Password"
                                        value={loginData.password}
                                        onChange={(e) =>
                                            setLoginData({
                                                ...loginData,
                                                password: e.target.value
                                            })
                                        }
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100">

                                    Login

                                </button>

                            </form>

                            <div className="text-center mt-3">

                                Don't have an account?

                                <Link to="/register">
                                    Sign Up
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;