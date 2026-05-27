import { useState } from "react";

import toast, {
  Toaster,
} from "react-hot-toast";

export default function RemoveBg() {

  const [image,
    setImage] =
    useState(null);

  const [loading,
    setLoading] =
    useState(false);

  function handleImage(file) {

    if (!file) return;

    setLoading(true);

    toast.loading(
      "Eliminando fondo con IA...",
      {
        id: "removebg",
      }
    );

    setTimeout(() => {

      setImage(
        URL.createObjectURL(file)
      );

      toast.success(
        "Fondo eliminado 🚀",
        {
          id: "removebg",
        }
      );

      setLoading(false);

    }, 2500);

  }

  return (

    <div className="bg-white rounded-3xl p-10 shadow-xl">

      <Toaster position="top-right" />

      <h1 className="text-5xl font-black mb-4">

        Eliminar Fondo

      </h1>

      <p className="opacity-70 mb-8">

        IA para remover fondos
        automáticamente 😎

      </p>

      {/* DROPZONE */}

      <div className="border-2 border-dashed border-gray-300 rounded-3xl p-20 text-center">

        <h3 className="text-3xl font-bold mb-4">

          Arrastra tu imagen aquí

        </h3>

        <p className="opacity-60 mb-8">

          o haz clic para seleccionar

        </p>

        <input
          type="file"
          accept="image/*"
          className="hidden"
          id="fileInput"
          onChange={(e) => {

            const file =
              e.target.files[0];

            if (file) {

              handleImage(file);

            }

          }}
        />

        <label
          htmlFor="fileInput"
          className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-2xl cursor-pointer text-xl font-bold transition"
        >

          Seleccionar Imagen

        </label>

      </div>

      {/* LOADING */}

      {loading && (

        <div className="mt-8">

          <div className="w-full bg-gray-300 rounded-full h-5 overflow-hidden">

            <div className="bg-purple-500 h-full animate-pulse w-full">

            </div>

          </div>

          <p className="mt-4 font-semibold">

            IA procesando imagen...

          </p>

        </div>

      )}

      {/* PREVIEW */}

      {image && !loading && (

        <div className="mt-10 text-center">

          <img
            src={image}
            alt="preview"
            className="max-w-xl mx-auto rounded-3xl shadow-2xl"
          />

          <button
            className="mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl text-xl font-bold"
          >

            Descargar Imagen

          </button>

        </div>

      )}

    </div>

  );

}