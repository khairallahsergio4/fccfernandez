
import {
  FaFacebookF,
  FaArrowRight,
  FaNewspaper,
} from "react-icons/fa";
import { useLang } from "../../hooks/useLang";

export default function FacebookPost() {
  const { t } = useLang();

  // Reemplazar por la URL real de la Fundación
  const facebookUrl = "https://www.facebook.com/FCCF.ARGENTINA/";

  const iframeUrl =
    `https://www.facebook.com/plugins/page.php?` +
    `href=${encodeURIComponent(facebookUrl)}` +
    `&tabs=timeline` +
    `&width=500` +
    `&height=850` +
    `&small_header=false` +
    `&adapt_container_width=true` +
    `&hide_cover=false` +
    `&show_facepile=false`;

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Encabezado */}
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-[#286044] mb-3">
            <FaFacebookF />
            {t("noticias.tag")}
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t("noticias.heading")}
          </h2>

          <p className="text-gray-600 leading-relaxed">
            {t("noticias.intro")}
          </p>
        </div>

        {/* Contenido principal */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_500px] gap-10 lg:gap-14 items-start">

          {/* Presentación institucional */}
          <div className="lg:sticky lg:top-24">
            <div className="w-16 h-16 rounded-2xl bg-[#286044]/10 flex items-center justify-center mb-6">
              <FaFacebookF className="text-[#1877F2] text-3xl" />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {t("noticias.subtitle")}
            </h3>

            <p className="text-gray-600 leading-relaxed mb-8 max-w-lg">
              {t("noticias.description")}
            </p>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-11 h-11 rounded-xl bg-white shadow-sm border border-gray-200 flex items-center justify-center">
                <FaNewspaper className="text-[#286044] text-lg" />
              </div>

              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  {t("noticias.newsTitle")}
                </p>
                <p className="text-sm text-gray-500">
                  {t("noticias.newsDescription")}
                </p>
              </div>
            </div>

            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-[#1877F2] text-white font-semibold hover:bg-[#1666cc] transition-all shadow-sm hover:shadow-md"
            >
              <FaFacebookF />
              {t("noticias.button")}
              <FaArrowRight className="text-sm" />
            </a>
          </div>

          {/* Facebook Feed */}
          <div className="w-full max-w-[500px] mx-auto lg:mx-0 lg:justify-self-end">

            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-gray-900">
                  {t("noticias.feedTitle")}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {t("noticias.feedDescription")}
                </p>
              </div>

              <div className="w-10 h-10 rounded-full bg-[#1877F2]/10 flex items-center justify-center">
                <FaFacebookF className="text-[#1877F2]" />
              </div>
            </div>

            <div className="w-full bg-white rounded-2xl overflow-hidden shadow-md border border-gray-200">
              <iframe
                key={facebookUrl}
                title="Publicaciones de Facebook de la Fundación"
                src={iframeUrl}
                width="500"
                height="850"
                style={{
                  border: "none",
                  width: "100%",
                  display: "block",
                  minHeight: "850px",
                }}
                scrolling="yes"
                frameBorder="0"
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <p className="text-xs text-gray-400 text-center mt-4">
              {t("noticias.footer")}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
