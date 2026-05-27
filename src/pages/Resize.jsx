import { useState } from "react";

import toast, {
  Toaster,
} from "react-hot-toast";

export default function Resize() {

  const [image,
    setImage] =
    useState(null);

  const [resizedImage,
    setResizedImage] =
    useState(null);

  const [width,
    setWidth] =
    useState(800);

  const [height,
    setHeight] =
    useState(600);

  const [loading,
    setLoading] =
    useState(false);

  function resizeImage(file) {

    if (!file) return;

    try {

      setLoading(true);

      toast.loading(
        "Redimensionando imagen...",
        {
          id: "resize",
        }
      );

      const img =
        new Image();

      img.src =
        URL.createObjectURL(file);

      img.onload = () => {

        const canvas =
          document.createElement(
            "canvas"
          );

        canvas.width =
          width;

        canvas.height =
          height;

        const ctx =
          canvas.getContext("2d");

        ctx.drawImage(
          img,
          0,
          0,
          width,
          height
        );

        const resized =
          canvas.toDataURL(
            "image/jpeg",
            0.9
          );

        setImage(
          URL.createObjectURL(file)
        );

        setResizedImage(
          resized
        );

        toast.success(
          "Imagen redimensionada 🚀",
          {
            id: "resize",
          }
        );

        setLoading(false);

      };

    } catch (error) {

      console.log(error);

      toast.error(
        "Error al redimensionar"
      );

      setLoading(false);

    }

  }

  return (

    <div className="bg-white rounded-3xl p-10 shadow-xl">

      <Toaster position="top-right" />

      <h1 className="text-5xl font-black mb-4">

        Redimensionar Imagen

      </h1>

      <p className="opacity-70 mb-8">

        Cambia el tamaño fácilmente 😎

      </p>

      {/* INPUTS */}

      <div className="grid md:grid-cols-2 gap-6 mb-8">

        <input
          type="number"
          value={width}
          onChange={(e) =>
            setWidth(
              Number(
                e.target.value
              )
            )
          }
          placeholder="Ancho"
          className="border rounded-2xl p-4"
        />

        <input
          type="number"
          value={height}
          onChange={(e) =>
            setHeight(
              Number(
                e.target.value
              )
            )
          }
          placeholder="Alto"
          className="border rounded-2xl p-4"
        />

      </div>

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

              resizeImage(file);

            }

          }}
        />

        <label
          htmlFor="fileInput"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl cursor-pointer text-xl font-bold transition"
        >

          Seleccionar Imagen

        </label>

      </div>

      {/* LOADING */}

      {loading && (

        <p className="mt-8 text-xl font-semibold">

          Redimensionando...

        </p>

      )}

      {/* PREVIEW */}

      {resizedImage && !loading && (

        <div className="mt-10 text-center">

          <div className="grid md:grid-cols-2 gap-8">

            <div>

              <h2 className="text-2xl font-bold mb-4">

                Original

              </h2>

              <img
                src={image}
                alt="original"
                className="rounded-3xl shadow-xl"
              />

            </div>

            <div>

              <h2 className="text-2xl font-bold mb-4">

                Redimensionada

              </h2>

              <img
                src={resizedImage}
                alt="resized"
                className="rounded-3xl shadow-xl"
              />

            </div>

          </div>

          <a
            href={resizedImage}
            download="pixora-resized.jpg"
            className="mt-8 inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl text-xl font-bold"
          >

            Descargar Imagen

          </a>

        </div>

      )}

    </div>

  );

}