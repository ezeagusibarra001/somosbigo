"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SVGProps, useState } from "react";
import { countries } from "@/constants/Global";

const navigation = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/somosbigo",
    icon: (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/somosbigo",
    icon: (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path
          fillRule="evenodd"
          d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/somosbigo/",
    icon: (props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>) => (
      <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
        <svg
          fill="currentColor"
          viewBox="0 0 32 32"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            {" "}
            <title>linkedin</title>{" "}
            <path d="M28.778 1.004h-25.56c-0.008-0-0.017-0-0.027-0-1.199 0-2.172 0.964-2.186 2.159v25.672c0.014 1.196 0.987 2.161 2.186 2.161 0.010 0 0.019-0 0.029-0h25.555c0.008 0 0.018 0 0.028 0 1.2 0 2.175-0.963 2.194-2.159l0-0.002v-25.67c-0.019-1.197-0.994-2.161-2.195-2.161-0.010 0-0.019 0-0.029 0h0.001zM9.9 26.562h-4.454v-14.311h4.454zM7.674 10.293c-1.425 0-2.579-1.155-2.579-2.579s1.155-2.579 2.579-2.579c1.424 0 2.579 1.154 2.579 2.578v0c0 0.001 0 0.002 0 0.004 0 1.423-1.154 2.577-2.577 2.577-0.001 0-0.002 0-0.003 0h0zM26.556 26.562h-4.441v-6.959c0-1.66-0.034-3.795-2.314-3.795-2.316 0-2.669 1.806-2.669 3.673v7.082h-4.441v-14.311h4.266v1.951h0.058c0.828-1.395 2.326-2.315 4.039-2.315 0.061 0 0.121 0.001 0.181 0.003l-0.009-0c4.5 0 5.332 2.962 5.332 6.817v7.855z"></path>{" "}
          </g>
        </svg>
      </svg>
    ),
  },
];

export default function Footer() {
  const navigationFooter = [
    {
      title: "Sobre Nosotros",
      list: [
        {
          name: "Términos y condiciones",
          href: "/terminos-y-condiciones",
          // target: "_blank",
          modal: false,
        },
        {
          name: "Preguntas frecuentes",
          href: "/preguntas-frecuentes",
          modal: false,
        },
        {
          name: "Prensa",
          href: "/prensa",
        },
      ],
    },
    {
      title: "Ayuda",
      list: [
        {
          name: "hola@somosbigo.com",
          href: "mailto:hola@somosbigo.com",
        },
        {
          name: "+54 9 11 6056-9271",
          href: `https://wa.me/5491160569271`,
          target: "_blank",
        },
      ],
    },
    {
      title: "SomosBigo Pet Tech LLC",
      list: [
        {
          name: "1209 MOUNTAIN ROAD PL NE STE R, Albuquerque, New Mexico 87110",
          href: "",
        },
        {
          name: "+54 9 11 6056-9271",
          href: "tel:+5491160569271",
          target: "_blank",
        },
      ],
    },
  ];

  const [showModal, setShowModal] = useState(false);
  const [redirectPath, setRedirectPath] = useState("");
  const router = useRouter();

  const handleCountrySelect = (url: string) => {
    setShowModal(false);
    router.push(url + redirectPath);
  };

  return (
    <div className="bg-gray/5 px-12 -mb-4">
      <div className="mx-auto max-w-7xl gap-12 py-6 grid sm:grid-cols-2 md:grid-cols-3">
        {navigationFooter.map((nav, index) => (
          <div key={index} className="flex flex-col gap-2">
            <h2 className="text-lg text-black font-bold">{nav.title}</h2>
            <ul className="text-violet-dark font-light flex flex-col gap-1">
              {nav.list.map(
                (option: {
                  name: string;
                  href: string;
                  target?: string;
                  modal?: boolean;
                }) => (
                  <li key={option.name}>
                    {option.modal ? (
                      <button
                        onClick={() => {
                          setRedirectPath(option.href);
                          setShowModal(true);
                        }}
                        className="text-left underline"
                      >
                        {option.name}
                      </button>
                    ) : (
                      <Link
                        target={option.target ? option.target : "_self"}
                        href={option.href}
                      >
                        {option.name}
                      </Link>
                    )}
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl pt-12 pb-6 grid grid-cols-1 md:grid-cols-2">
        <div className="flex justify-center md:justify-end space-x-6 md:order-2">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">{item.name}</span>
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center md:text-left text-xs leading-5 text-gray-500">
            &copy; 2024 SomosBigo. Todos los derechos reservados.
          </p>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full">
            <h2 className="text-lg font-bold mb-4">Selecciona tu país</h2>
            <ul className="flex flex-col gap-2">
              {countries.map((country) => (
                <li key={country.code}>
                  <button
                    onClick={() => handleCountrySelect(country.url!)}
                    className={`w-full text-left p-2 rounded hover:bg-gray-100 ${
                      country.available
                        ? "cursor-pointer text-black"
                        : "cursor-not-allowed text-gray-400 bg-gray-200"
                    }`}
                    disabled={!country.available}
                  >
                    {country.name}
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 w-full bg-gray-200 p-2 rounded"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
