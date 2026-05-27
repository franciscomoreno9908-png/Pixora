import {
  FaFilePdf,
  FaImage,
  FaMagic,
  FaCompress,
} from "react-icons/fa";

import {
  Link,
} from "react-router-dom";

export default function Home() {

  return (

    <div className="space-y-10">

      {/* HERO */}

      <div className="bg-white rounded-3xl p-14 shadow-xl text-center">

        <h1 className="text-7xl font-black mb-6">

          Pixora 🚀

        </h1>

        <p className="text-2xl opacity-70 max-w-3xl mx-auto mb-10">

          Plataforma moderna para trabajar
          con PDFs e imágenes usando IA.

        </p>

        <div className="flex flex-wrap justify-center gap-6">

          <Link
            to="/compress"
            className="bg-red-500 hover:bg-red-600 text-white px-10 py-5 rounded-2xl text-xl font-bold transition"
          >

            Comprimir Imagen

          </Link>

          <Link
            to="/jpg-to-pdf"
            className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-5 rounded-2xl text-xl font-bold transition"
          >

            JPG a PDF

          </Link>

        </div>

      </div>

      {/* TOOLS */}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        <Link
          to="/compress"
          className="bg-white rounded-3xl p-10 shadow-xl hover:scale-105 transition"
        >

          <FaCompress className="text-5xl text-red-500 mb-6" />

          <h2 className="text-3xl font-black mb-4">

            Comprimir

          </h2>

          <p className="opacity-70">

            Reduce el tamaño de imágenes.

          </p>

        </Link>

        <Link
          to="/jpg-to-pdf"
          className="bg-white rounded-3xl p-10 shadow-xl hover:scale-105 transition"
        >

          <FaFilePdf className="text-5xl text-blue-500 mb-6" />

          <h2 className="text-3xl font-black mb-4">

            JPG a PDF

          </h2>

          <p className="opacity-70">

            Convierte imágenes a PDF.

          </p>

        </Link>

        <Link
          to="/remove-bg"
          className="bg-white rounded-3xl p-10 shadow-xl hover:scale-105 transition"
        >

          <FaMagic className="text-5xl text-purple-500 mb-6" />

          <h2 className="text-3xl font-black mb-4">

            Remove BG

          </h2>

          <p className="opacity-70">

            Elimina fondos usando IA.

          </p>

        </Link>

        <Link
          to="/resize"
          className="bg-white rounded-3xl p-10 shadow-xl hover:scale-105 transition"
        >

          <FaImage className="text-5xl text-orange-500 mb-6" />

          <h2 className="text-3xl font-black mb-4">

            Resize

          </h2>

          <p className="opacity-70">

            Cambia tamaños fácilmente.

          </p>

        </Link>

      </div>

      {/* STATS */}

      <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl p-14 text-white shadow-2xl">

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div>

            <h2 className="text-6xl font-black mb-3">

              50K+

            </h2>

            <p className="text-xl">

              Archivos procesados

            </p>

          </div>

          <div>

            <h2 className="text-6xl font-black mb-3">

              99%

            </h2>

            <p className="text-xl">

              Usuarios felices 😎

            </p>

          </div>

          <div>

            <h2 className="text-6xl font-black mb-3">

              IA

            </h2>

            <p className="text-xl">

              Herramientas inteligentes

            </p>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <div className="text-center opacity-60 py-10">

        © 2026 Pixora — All rights reserved

      </div>

    </div>

  );

}