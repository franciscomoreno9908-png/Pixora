import {
  FaCompress,
  FaFilePdf,
  FaMagic,
  FaImage,
} from "react-icons/fa";

import {
  Link,
} from "react-router-dom";

export default function Sidebar() {

  return (

    <div className="bg-white rounded-3xl p-6 shadow-xl h-fit">

      <h2 className="text-2xl font-bold mb-6">
        Herramientas
      </h2>

      <div className="flex flex-col gap-4">

        <Link
          to="/compress"
          className="flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-100 transition"
        >

          <FaCompress />

          Comprimir

        </Link>

        <Link
          to="/jpg-to-pdf"
          className="flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-100 transition"
        >

          <FaFilePdf />

          JPG a PDF

        </Link>

        <Link
          to="/remove-bg"
          className="flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-100 transition"
        >

          <FaMagic />

          Eliminar Fondo

        </Link>

        <Link
          to="/resize"
          className="flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-100 transition"
        >

          <FaImage />

          Redimensionar

        </Link>

      </div>

    </div>

  );

}