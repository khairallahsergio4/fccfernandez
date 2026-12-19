import {
  MapPin,
  Phone,
 Mail,
  Landmark,
} from "lucide-react";
import {useLang} from "../../hooks/useLang";

export default function ContactSection() {
    const {t}=useLang()
  return (
    <section className="bg-yellow-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Fundación */}
          <div className="bg-white rounded-2xl shadow-lg border border-yellow-200 p-8">
            <h2 className="text-2xl font-bold mb-6">
              {t("contacto.nombreFundacion")}
            </h2>

            {/* Dirección */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg"> {t("contacto.direccion")}</h3>
              </div>

              <p> {t("contacto.nombreFundacion")}</p>
              <p>Matienzo s/n</p>
              <p>C.P. 4322 Fernández</p>
              <p>Santiago del Estero - Argentina</p>


               <div style={{
      width: "100%",
      maxWidth: "800px",
      aspectRatio: "4 / 3",
      overflow: "hidden",
      borderRadius: "12px",
      marginTop:"20px",
      marginBottom:"20px"

    }}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2786.5477859387374!2d-63.886843000000006!3d-27.912754999999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjfCsDU0JzQ1LjkiUyA2M8KwNTMnMTIuNiJX!5e1!3m2!1ses!2sar!4v1797632513832!5m2!1ses!2sar"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        title="Ubicación en Google Maps"
      />
    </div>


            </div>

            {/* Teléfono */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Phone className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg"> {t("contacto.telefono")}</h3>
              </div>

              <a
                href="tel:+543854911542"
                className="hover:text-yellow-700"
              >
                +54 (0385) 154111443
              </a>
            </div>



            {/* Email */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg">{t("contacto.correo")}</h3>
              </div>

              <a
                href="mailto:mail@fccfernandez.org"
                className="text-blue-600 hover:underline"
              >
                mail@fccfernandez.org
              </a>
            </div>
          </div>
          

          {/* Asociación */}
          <div className="bg-white rounded-2xl shadow-lg border border-yellow-200 p-8">
            <h2 className="text-2xl font-bold mb-6">
              {t("contacto.asociaciones")}
            </h2>

            {/* Dirección */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg">{t("contacto.direccion")}</h3>
              </div>

              <p>Freundeskreis Nordargentinien e. V.</p>
              <p>Seestraße 5/1</p>
              <p>74831 Gundelsheim-Böttingen</p>
              <p>Alemania</p>


              <div
      style={{
        width: "100%",
        maxWidth: "800px",
        aspectRatio: "4 / 3",
        overflow: "hidden",
        borderRadius: "12px",
        marginTop:"20px",
        marginBottom:"20px"

      }}
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2056.7509762138366!2d9.141184575495345!3d49.29001417023632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4798207f917bffff%3A0x1d12443fa7a92735!2sFundaci%C3%B3n%20Centro%20de%20Capacitaci%C3%B3n%20Fern%C3%A1ndez!5e1!3m2!1ses!2sar!4v1797633097891!5m2!1ses!2sar"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        title="Fundación Centro de Capacitación Fernández"
      />
    </div>
            </div>

            {/* Teléfonos */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Phone className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg">{t("contacto.telefono")}</h3>
              </div>

              <div className="space-y-2">
                <p>0049-(0)6261-62723 (Gerlinde Black)</p>
                <p>0049-(0)6269-8226 (Gudrun Brauch)</p>
              </div>
            </div>



            {/* Email */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Mail className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-lg">{t("contacto.correo")}</h3>
              </div>

              <a
                href="mailto:freundeskreis@fccfernandez.org"
                className="text-blue-600 hover:underline"
              >
                freundeskreis@fccfernandez.org
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}