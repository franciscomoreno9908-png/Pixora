import { useState } from "react";

import { jsPDF } from "jspdf";

import toast, {
  Toaster,
} from "react-hot-toast";

export default function JpgToPdf() {

  const [loading,
    setLoading] =
    useState(false);

  async function convertToPDF(file) {

    if (!file) return;

    try {

      setLoading(true);

      toast.loading(
        "Convirtiendo PDF...",
        {
          id: "pdf",
        }
      );

      const reader =
        new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => {

        const pdf =
          new jsPDF();

        const img =
          new Image();

        img.src =
          reader.result;

        img.onload = () => {

          const width =
            pdf.internal.pageSize.getWidth();

          const height =
            (img.height * width) /
            img.width;

          pdf.addImage(
            img,
            "JPEG",
            0,
            0,
            width,
            height
          );

          pdf.save("pixora.pdf");

          toast.success(
            "PDF generado 🚀",
            {
              id: "pdf",
            }
          );

          setLoading(false);

        };

      };

    } catch (error) {

      console.log(error);

      toast.error(
        "Error al convertir"
      );

      setLoading(false);

    }

  }

  return (

    <div className="bg-white rounded-3xl p-10 shadow-xl">

      <Toaster position="top-right" />

      <h1 className="text-5xl font-black mb-4">

        JPG a PDF

      </h1>

      <p className="opacity-70 mb-8">

        Convierte imágenes a PDF
        rápidamente 🚀

      </p>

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

              convertToPDF(file);

            }

          }}
        />

        <label
          htmlFor="fileInput"
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl cursor-pointer text-xl font-bold transition"
        >

          Seleccionar Imagen

        </label>

      </div>

      {loading && (

        <p className="mt-8 text-xl font-semibold">

          Generando PDF...

        </p>

      )}

    </div>

  );

}