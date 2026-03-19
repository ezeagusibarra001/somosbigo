import Link from "next/link";

export default function WelcomeSection() {
  return (
    <div className="bg-white text-primary-800 -mb-4">
      <div className="relative isolate overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-start justify-center md:mx-8">
            <h2 className="max-w-2xl text-3xl tracking-tight lg:text-4xl lg:col-span-2 xl:col-auto font-bold">
              Conectamos a dueños de mascotas con cuidadores responsables
            </h2>
            <div className="mt-6 max-w-xl lg:mt-0 xl:col-end-1 xl:row-start-1">
              <p className="text-lg leading-8">
                SomosBigo, es el destino perfecto para conectar dueños de
                mascotas con cuidadores responsables y apasionados. Nos
                enorgullece ofrecer una plataforma dedicada a crear relaciones
                de confianza y cuidado excepcional para tus adorables compañeros
                peludos.
              </p>

              <div className="mt-10 flex items-center gap-x-6">
                <Link
                  href="/cuidador"
                  className="rounded-md bg-primary-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                >
                  Quiero ser cuidador
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white sm:h-32" />
      </div>
      <div className="py-16 px-5 text-gray-900">
        <div className="container mx-auto text-center">
          <h2 className="max-w-2xl text-2xl text-left tracking-tight lg:text-4xl lg:col-span-2 xl:col-auto mb-10 font-bold">
            ¿Por qué elegirnos?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 text-primary-500 mx-4">
            <div className="bg-white border p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-center"></div>
              <h3 className="text-xl font-semibold mb-2">
                Cuidadores verificados
              </h3>
              <p>
                Cada cuidador pasa por un riguroso proceso de selección para
                garantizar la seguridad y confiabilidad.
              </p>
            </div>
            <div className="bg-white border p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-center"></div>
              <h3 className="text-xl font-semibold mb-2">
                Calidad del servicio
              </h3>
              <p>
                Nuestros cuidadores son apasionados y experimentados, lo que
                garantiza que las mascotas reciban amor y atención.
              </p>
            </div>
            <div className="bg-white border p-6 rounded-lg shadow-lg">
              <div className="flex items-center justify-center"></div>
              <h3 className="text-xl font-semibold mb-2">
                Comunicación continua
              </h3>
              <p>
                Los cuidadores mantendrán una comunicación cercana,
                proporcionándote fotos, videos y audios para que estés al tanto
                del bienestar de tu mascota.
              </p>
            </div>
            <div className="relative bg-white border p-6 rounded-lg shadow-lg">
              {/* <div className="top-2 -right-10 absolute border border-white rounded-md bg-primary-500 px-4 py-2 rotate-45">
                <p className="text-white text-xs w-fit block">PRÓXIMAMENTE</p>
              </div> */}
              <h3 className="text-xl font-semibold mb-2">Mascota segura</h3>
              <p>
                Podes adquirir en nuestra tienda online la medalla QR para
                ayudarte en caso del extravío de tu mascota.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
