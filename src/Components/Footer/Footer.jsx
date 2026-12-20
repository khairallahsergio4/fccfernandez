import buo from "../../assets/images/buo.png";
import { useLang } from "../../hooks/useLang";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { Link } from 'react-router-dom';


export default function Footer() {
  const { t } = useLang();

  const fundacion = [
    { name: t("menu.lafundacion.item2"), href: "/who" },
    { name: t("menu.lafundacion.item3"), href: "/administration" },
    { name: t("menu.lafundacion.item4"), href: "/circular" },
    { name: t("menu.lafundacion.item5"), href: "/history" },
    { name: t("menu.lafundacion.item6"), href: "/volunteers" },
    { name: t("menu.lafundacion.item7"), href: "/garden" },
    { name: t("menu.lafundacion.item8"), href: "/tourism" },
    { name: t("menu.lafundacion.item9"), href: "/contact" },

  ];

  const escuela = [
    { name: t("menu.escuela.item2"), href: "/institutional" },
    { name: t("menu.escuela.item3"), href: "/offer" },
    { name: t("menu.escuela.item4"), href: "/teachers" },
    { name: t("menu.escuela.item5"), href: "/registration" },
    { name: t("menu.escuela.item6"), href: "/contactschool" },

  ];

  const productos = [
    { name: t("menu.productos.item2"), href: "/honey" },
    { name: t("menu.productos.item3"), href: "/energies" },
  ];

  return (
    <footer className="site-footer bg-gray-900 text-gray-300 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Logo + descripción */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-20 h-20 flex items-center justify-center">
                <img src={buo} alt="Logo" />
              </div>
            </div>

            <p className="text-sm leading-7 max-w-xs text-gray-400">
              {t("footer.redes")}
            </p>


          </div>

          {/* Fundación */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              {t("menu.lafundacion.item1")}
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a href="https://maps.app.goo.gl/9k4mX9unsyuLPpAY7" target="_blank" className="hover:text-white transition">
                  {t("footer.mapa")}
                </a>
              </li>
              {fundacion.map((item) => (
                <li key={item.name}>

                  <Link className="hover:text-white transition" to={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Escuela */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              {t("menu.escuela.item1")}
            </h3>

            <ul className="space-y-4 text-sm">
              {escuela.map((item) => (
                <li key={item.name}>
                         <Link className="hover:text-white transition" to={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

               {/* Redes */}
            <div className="flex gap-5 mt-8">

              <a href="https://www.facebook.com/EscuelaAmntena34" className="hover:text-white transition" target="blank">
                <FaFacebook className="text-xl" />
              </a>

              <a href="https://www.instagram.com/efpcl34?gwpx=dzJjZXRiMnl0aWlk" className="hover:text-white transition" target="blank">
                <FaInstagram className="text-xl" />
              </a>

              {/* <a href="#" className="hover:text-white transition">
                <FaTiktok className="text-xl" />
              </a>

              <a href="#" className="hover:text-white transition">
                <FaYoutube className="text-xl" />
              </a> */}
            </div>
          </div>

          {/* Productos */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              {t("menu.productos.item1")}
            </h3>

            <ul className="space-y-4 text-sm">
              {productos.map((item) => (
                <li key={item.name}>
                           <Link className="hover:text-white transition" to={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>
          </div>
        </div>

        {/* Línea inferior */}
        <div className="border-t border-gray-800 mt-16 pt-8 text-sm text-gray-500 flex flex-col md:flex-row justify-center gap-4">
          <span>

            <a href="https://wa.me/543855307491" target="blank">© {new Date().getFullYear()} {t("web.nombreFundacion")} - {t("footer.desarrollado")}</a>
            
          </span>

        </div>
      </div>
    </footer>
  );
}