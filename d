
<section class="divisiones">

    <div class="contenedor-principal cont_p_reverse" id="card-gas1">

        <div class="cont_carruInfo">

            <div class="con_carru">

                <h1 data-campo="nombre"></h1>

                <div class="galeria-producto">

                    <!-- Flecha izquierda -->
                    <button class="carousel-control-prev" type="button"
                        data-bs-target="#carouselQboGas1" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Anterior</span>
                    </button>

                    <div id="carouselQboGas1" class="carousel slide carru_cont_producto"
                        data-bs-ride="carousel">

                        <!-- Imágenes del JSON -->
                        <div class="carousel-inner carru_cont_img" data-campo="imagenes">
                        </div>

                        <!-- Indicadores -->
                        <div class="carousel-indicators indicadores-externos"
                            data-campo="indicadores">
                        </div>

                    </div>

                    <!-- Flecha derecha -->
                    <button class="carousel-control-next" type="button"
                        data-bs-target="#carouselQboGas1" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Siguiente</span>
                    </button>

                </div>

            </div>

            <div class="link_precio">

                <span data-campo="precio"></span>

                <a data-campo="boton" target="_blank" rel="noopener noreferrer">
                    Consultar por WhatsApp
                </a>

            </div>

        </div>

        <div class="cont_tabla">

            <h2>Información técnica</h2>

            <div class="table-responsive">

                <table class="table">
                    <tbody data-campo="medidas"></tbody>
                </table>

            </div>

        </div>

    </div>

</section>
