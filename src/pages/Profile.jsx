import React, { useEffect, useState } from "react";


function Profile(){


    const [usuario,setUsuario] = useState(null);



    useEffect(()=>{


        const parametros = new URLSearchParams(

            window.location.search

        );


        const datos = parametros.get("usuario");



        if(datos){


            const usuarioGoogle = JSON.parse(

                decodeURIComponent(datos)

            );


            localStorage.setItem(

                "usuario",

                JSON.stringify(usuarioGoogle)

            );


            setUsuario(usuarioGoogle);


        }



    },[]);



    if(!usuario){


        return (

            <div className="container">

                <div className="card">

                    <h2>

                    Cargando usuario...

                    </h2>

                </div>

            </div>

        );


    }



    return(


        <div className="container">


            <div className="card">


                <h2>

                    Bienvenido

                </h2>



                <img

                    className="profile-image"

                    src={usuario.foto}

                    alt="Usuario"

                />



                <div className="user-name">

                    {usuario.nombre}

                </div>



                <div className="user-email">

                    {usuario.correo}

                </div>



            </div>


        </div>


    );


}


export default Profile;