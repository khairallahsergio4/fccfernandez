
import {
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaEnvelope,
  FaArrowRight,
  FaWhatsapp
} from "react-icons/fa";

import { useLang } from "../../hooks/useLang";

export default function ContactSchool() {
  const { t } = useLang();

  const contactos = [
    {
      icon: FaFacebookF,
      title: "escuela.contactschool.channels.facebook.title",
      description: "escuela.contactschool.channels.facebook.description",
      value: "EscuelaAmntena34",
      href: "https://www.facebook.com/EscuelaAmntena34",
      label: "escuela.contactschool.channels.facebook.label",
      color: "bg-[#1877F2]",
      external: true
    },
    {
      icon: FaInstagram,
      title: "escuela.contactschool.channels.instagram.title",
      description: "escuela.contactschool.channels.instagram.description",
      value: "@efpcl34",
      href: "https://www.instagram.com/efpcl34?gwpx=dzJjZXRiMnl0aWlk",
      label: "escuela.contactschool.channels.instagram.label",
      color: "bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]",
      external: true
    },
    {
      icon: FaWhatsapp,
      title: "escuela.contactschool.channels.phone.title",
      description: "escuela.contactschool.channels.phone.description",
      value: "543854204686",
      href: "https://wa.me/543854204686",
      label: "escuela.contactschool.channels.phone.label",
      color: "bg-[#286044]",
      external: false
    },
    {
      icon: FaEnvelope,
      title: "escuela.contactschool.channels.email.title",
      description: "escuela.contactschool.channels.email.description",
      value: "EFPCL34@gmail.com",
      href: "mailto:EFPCL34@gmail.com",
      label: "escuela.contactschool.channels.email.label",
      color: "bg-[#b49d55]",
      external: false
    }
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8f9f6] px-5 py-20 md:px-8 lg:py-24">

      <div className="mx-auto max-w-6xl">

        {/* ENCABEZADO */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="inline-block rounded-full bg-[#eaf1ec] px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#286044]">
            {t("escuela.contactschool.tag")}
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#183e30] md:text-4xl">
            {t("escuela.contactschool.heading")}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-gray-500 md:text-lg">
            {t("escuela.contactschool.intro")}
          </p>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#b4a76a]" />

        </div>

        {/* INFORMACIÓN DE CONTACTO */}
        <div className="mb-14">

          <div className="mb-7">
            <h3 className="text-xl font-bold text-[#183e30]">
              {t("escuela.contactschool.channels.title")}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {t("escuela.contactschool.channels.description")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {contactos.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-7"
                >

                  <div className="flex items-start justify-between">

                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm ${item.color}`}>
                      <Icon size={21} />
                    </div>

                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                      {t("escuela.contactschool.cardLabel")}
                    </span>

                  </div>

                  <h4 className="mt-6 text-lg font-bold text-[#183e30]">
                    {t(item.title)}
                  </h4>

                  <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-gray-500">
                    {t(item.description)}
                  </p>

                  <div className="mt-5 border-t border-gray-100 pt-5">

                    <p className="mb-4 break-all text-sm font-semibold text-gray-700">
                      {item.value}
                    </p>

                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#286044] transition-all hover:gap-3 hover:text-[#b49d55]"
                    >
                      {t(item.label)}
                      <FaArrowRight size={12} />
                    </a>

                  </div>

                </article>
              );
            })}

          </div>
        </div>

        {/* UBICACIÓN */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf1ec] text-[#286044]">
                <FaMapMarkerAlt size={22} />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#b49d55]">
                  {t("escuela.contactschool.location.tag")}
                </span>

                <h3 className="mt-1 text-xl font-bold text-[#183e30] md:text-2xl">
                  {t("escuela.contactschool.location.title")}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {t("escuela.contactschool.location.description")}
                </p>
              </div>

            </div>

            <a
              href="https://maps.app.goo.gl/tAqcmsyt5NzxP48D7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#183e30] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#286044]"
            >
              {t("escuela.contactschool.location.button")}
              <FaExternalLinkAlt size={12} />
            </a>

          </div>

          {/* MAPA GOOGLE MAPS */}
          <div className="relative h-[300px] w-full border-t border-gray-100 sm:h-[380px] lg:h-[420px]">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2786.5477859387374!2d-63.886843000000006!3d-27.912754999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjfCsDU0JzQ1LjkiUyA2M8KwNTMnMTIuNiJX!5e1!3m2!1ses!2sar!4v1797632513832!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title={t("escuela.contactschool.location.mapTitle")}
              className="absolute inset-0"
            />

          </div>

        </div>

      </div>
    </section>
  );
}
