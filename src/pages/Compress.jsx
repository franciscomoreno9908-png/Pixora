import { useState } from "react";

import imageCompression from "browser-image-compression";

import {
  FaDownload,
} from "react-icons/fa";

import toast, {
  Toaster,
} from "react-hot-toast";

export default function Compress() {

  const [image, setImage] =
    useState(null);

  const [compressedImage,
    setCompressedImage] =
    useState(null);

  const [loading,
    setLoading] =
    useState(false);

  const [progress,
    setProgress] =
    useState(0);

  async function compressImage(file) {

    if (!file) return;

    try {

      setLoading(true);

      toast.loading(
        "Comprimiendo imagen...",
        {
          id: "compress",
        }
      );

      setProgress(10);

      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };

      setProgress(40);

      const compressedFile =
        await imageCompression(
          file,
          options
        );

      setProgress(80);

      const url =
        URL.createObjectURL(
          compressedFile
        );

      setCompressedImage(url);

      setProgress(100);

      toast.success(
        "Imagen comprimida 😎",
        {
          id: "compress",
        }
      );

      setTimeout(() => {

        setLoading(false);

      }, 500);

    } catch (error) {

      console.log(error);

      toast.error(
        "Error al comprimir"
      );

      setLoading(false);

    }
  }

  return (

    <div className="bg-white rounded-3xl p-10 shadow-xl">

      <Toaster position="top-right" />

      <h1 className="text-5xl font-black mb-4">

        Comprimir Imagen

      </h1>

      <p className="opacity-70 mb-8">

        Reduce el tamaño de imágenes
        fácilmente 🚀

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

              setImage(
                URL.createObjectURL(file)
              );

              compressImage(file);

            }

          }}
        />

        <label
          htmlFor="fileInput"
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-2xl cursor-pointer text-xl font-bold transition"
        >

          Seleccionar Imagen

        </label>

      </div>

      {/* LOADING */}

      {loading && (

        <div className="mt-8">

          <div className="w-full bg-gray-300 rounded-full h-5 overflow-hidden">

            <div
              className="bg-blue-500 h-full transition-all duration-300"
              style={{
                width: `${progress}%`,
              }}
            >

            </div>

          </div>

          <p className="mt-3 font-semibold">

            Comprimiendo...
            {progress}%

          </p>

        </div>

      )}

      {/* PREVIEW */}

      {compressedImage && (

        <div className="mt-10 text-center">

          <img
            src={compressedImage}
            alt="preview"
            className="max-w-xl mx-auto rounded-3xl shadow-2xl"
          />

          <a
            href={compressedImage}
            download="pixora-image.jpg"
            className="mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl text-xl font-bold inline-flex items-center gap-3"
          >

            <FaDownload />

            Descargar Imagen

          </a>

        </div>

      )}

    </div>

  );

}