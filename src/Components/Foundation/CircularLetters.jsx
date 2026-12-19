
import { useState } from "react";
import {
  FaFilePdf,
  FaDownload,
  FaCalendarAlt,
} from "react-icons/fa";
import { useLang } from "../../hooks/useLang";

const circulares = [
  {
    year: 2026,
    documents: [
      {
        id: 1,
        number: "01/2026",
        title: "Circular N.º 01/2026",
        date: "01/10/2026",
        files: {
          es: "/docs/circulars/2026/FCCF_Informe_Octubre_2026_Actualizado_261022_232331.pdf",
          de: "/docs/circulars/2026/FCCF_Rundbrief_Oktober_2026_DE_261022_232441.pdf",
        },
      },
    ],
  }
];

export default function CircularLetters() {
  const { t } = useLang();

  const [activeYear, setActiveYear] = useState(
    circulares[0]?.year || 2026
  );

  const selectedYear = circulares.find(
    (item) => item.year === activeYear
  );

  const documents = selectedYear?.documents || [];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-[#286044] mb-3">
            <FaFilePdf />
            {t("circularletters.tag")}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t("circularletters.heading")}
          </h2>

          <p className="text-gray-600 leading-relaxed">
            {t("circularletters.intro")}
          </p>
        </div>

        {/* Pestañas por año */}
        <div className="border-b border-gray-200 mb-8">
          <div className="flex gap-6 overflow-x-auto">
            {circulares.map((item) => (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveYear(item.year)}
                aria-pressed={activeYear === item.year}
                className={`relative shrink-0 pb-4 text-sm md:text-base font-semibold transition-colors ${
                  activeYear === item.year
                    ? "text-[#286044]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {item.year}

                {activeYear === item.year && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] rounded-full bg-[#286044]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Documentos */}
        <div className="space-y-4">
          {documents.length > 0 ? (
            documents.map((document) => (
              <article
                key={document.id}
                className="group flex flex-col sm:flex-row sm:items-center gap-5 p-5 md:p-6 rounded-2xl border border-gray-200 hover:border-[#286044]/40 hover:shadow-md transition-all"
              >
                {/* Icono PDF */}
                <div className="w-14 h-14 shrink-0 rounded-xl bg-red-50 flex items-center justify-center">
                  <FaFilePdf className="text-red-500 text-2xl" />
                </div>

                {/* Información */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-[#286044] bg-[#286044]/10 px-3 py-1 rounded-full">
                      {t("circularletters.document")}{" "}
                      {document.number}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <FaCalendarAlt />
                      {document.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">
                    {document.title}
                  </h3>
                </div>

              
{/* Descargas por idioma */}
<div className="flex items-center gap-2 shrink-0">
  <a
    href={document.files.es}
    download
    aria-label="ES"
    title="ES"
    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#286044] text-white hover:bg-[#1e4933] transition-colors"
  >
  <span className="text-sm font-bold" aria-label="Español">
  ES
</span>
    <FaDownload />
  </a>

  <a
    href={document.files.de}
    download
    aria-label="DE"
    title="DE"
    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#286044] text-[#286044] hover:bg-[#286044]/5 transition-colors"
  >
    <span className="text-sm font-bold" aria-label="Deutsch">
  DE
</span>
    <FaDownload />
  </a>
</div>

              </article>
            ))
          ) : (
            <div className="text-center py-16 px-4 rounded-2xl bg-gray-50 border border-dashed border-gray-300">
              <FaFilePdf className="text-4xl text-gray-300 mx-auto mb-4" />

              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                {t("circularletters.emptyTitle")}
              </h3>

              <p className="text-sm text-gray-500">
                {t("circularletters.emptyDescription")}
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
