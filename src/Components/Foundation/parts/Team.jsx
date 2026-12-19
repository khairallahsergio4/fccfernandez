import { useLang } from "../../../hooks/useLang"
import presidente from "../../../assets/images/concejo/presidente.jpeg" 
import secretaria from "../../../assets/images/concejo/secretaria.jpeg"
import tesorera from "../../../assets/images/concejo/tesorera.jpeg" 
import vocal1 from "../../../assets/images/concejo/vocal1.jpeg"
import vocal2 from  "../../../assets/images/concejo/vocal2.jpeg"
import vocal3 from "../../../assets/images/concejo/vocal2.jpeg" 
import vocal4 from  "../../../assets/images/concejo/vocal4.jpeg"







export default function Team() {
    const {t}=useLang();

    const concejo = [
  {
    id:1,
    nombre:t("concejo.1.nombre"),
    rol: t("concejo.1.rol"),
    imagen:presidente,
  },

    {
    id:2,
    nombre:t("concejo.2.nombre"),
    rol: t("concejo.2.rol"),
    imagen:secretaria,
  },  {
    id:3,
    nombre:t("concejo.3.nombre"),
    rol: t("concejo.3.rol"),
    imagen:tesorera,
  },  {
    id:4,
    nombre:t("concejo.4.nombre"),
    rol: t("concejo.4.rol"),
    imagen:
      vocal1,
  },  {
    id:5,
    nombre:t("concejo.5.nombre"),
    rol: t("concejo.5.rol"),
    imagen:vocal2,
  },  {
    id:6,
    nombre:t("concejo.6.nombre"),
    rol: t("concejo.6.rol"),
    imagen:vocal3,
  },  {
    id:7,
    nombre:t("concejo.7.nombre"),
    rol: t("concejo.7.rol"),
    imagen:vocal4,
  }
  
]
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:px-8 xl:grid-cols-3">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold text-cyan-900 mt-2 mb-6">
            {t("concejo.titulo")}
          </h2>
          <p className="text-mt-4 text-lg text-slate-600 leading-relaxed text-justify">
           {t("concejo.texto1")}
          </p>
        </div>
        <ul role="list" className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16 xl:col-span-2">
          {concejo.map((autoridad) => (
            <div key={autoridad.id}>
            <li key={autoridad.nombre}>
              <div className="flex items-center gap-x-6">
                <img
                  alt={autoridad.nombre}
                  src={autoridad.imagen}
                  className="size-32 rounded-full outline-1 -outline-offset-1 outline-black/5"
                />
                <div>
                  <h3 className="text-base/7 font-semibold tracking-tight text-gray-900">{autoridad.nombre}</h3>
                  <p className="text-sm/6 font-semibold text-indigo-600">{autoridad.rol}</p>
                </div>
              </div>
            </li>
            </div>
          ))}
        </ul>
      </div>
    </div>
  )
}
