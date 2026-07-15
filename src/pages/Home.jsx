import React from "react";


function Home(){


    const loginGoogle = () => {

        window.location.href =
        "http://localhost:3000/auth/google";

    };


    return(

        <div className="container">


            <div className="card">


                <h1>
                    Usuarios Mongo API
                </h1>


                <p>
                    Sistema de autenticación
                    utilizando MongoDB, JWT y Google OAuth
                </p>



                <button

                    className="google-btn"

                    onClick={loginGoogle}

                >

                    🔵 Iniciar sesión con Google

                </button>



            </div>


        </div>

    );


}


export default Home;