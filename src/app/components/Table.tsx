import { Table as TableType } from "@/types/global.types";
import { classNames } from "@/utils/app/className";

export default function Table({
  title,
  description,
  cols,
  data,
  noData = "Nada por aqui...",
  filters,
  callBack,
  add,
  hideOnMobile,
  loading = false,
}: TableType) {
  const minimumRows = 10;
  const emptyRows = Math.max(minimumRows - (data?.length || 0), 0);

  return (
    <div
      className={classNames(
        "px-4 sm:px-6 lg:px-8",
        hideOnMobile && "hidden md:block"
      )}
    >
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h2 className="text-xl font-semibold leading-6 text-primary-500">
            {title}
          </h2>
          <p className="mt-2 text-sm text-grey">{description}</p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">{add}</div>
      </div>
      <div className="flex gap-4 flex-wrap">{filters}</div>
      <div className="flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <div className="pt-10">
              <table className="min-w-full divide-y divide-background-stroke shadow ring-1 ring-black ring-opacity-5">
                <thead className="bg-white">
                  <tr>
                    {cols.map((col) => (
                      <th
                        key={col?.toString()}
                        scope="col"
                        className="py-3.5 px-2 text-left text-base text-black font-bold"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {loading
                    ? Array.from({ length: minimumRows }).map((_, index) => (
                        <tr key={index} className="animate-pulse">
                          {cols.map((_, colIndex) => (
                            <td
                              key={colIndex}
                              className="whitespace-nowrap py-6 px-2 text-sm font-medium text-gray-300 bg-gray-100"
                            >
                              <div className="h-5 bg-gray-300 rounded w-full aspect-video"></div>
                            </td>
                          ))}
                        </tr>
                      ))
                    : data &&
                      data.length > 0 &&
                      data.map((info) => (
                        <tr key={info.key}>
                          {info.content.map((content, index) => (
                            <td
                              key={index}
                              className="whitespace-nowrap py-6 px-2 text-sm font-medium text-gray-900"
                            >
                              {content}
                            </td>
                          ))}
                          {callBack && (
                            <td className="relative whitespace-nowrap py-6 px-2 text-right text-sm font-medium">
                              <button
                                onClick={() => callBack(info.key)}
                                className="text-primary-500 underline hover:bg-primary-500 hover:text-white rounded-sm p-2"
                              >
                                Más info
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}

                  {/* Render filas vacías para completar el mínimo de 10 */}
                  {!loading &&
                    Array.from({ length: emptyRows }).map((_, index) => (
                      <tr key={`empty-${index}`}>
                        {cols.map((_, colIndex) => (
                          <td
                            key={colIndex}
                            className="whitespace-nowrap py-10 px-2 text-sm text-gray-300"
                          >
                            {/* Puedes dejar esto vacío o agregar algún contenido vacío */}
                          </td>
                        ))}
                      </tr>
                    ))}
                </tbody>
              </table>
              {/* {!loading && (!data || data.length === 0) && (
                <div className="text-center flex justify-center items-center w-full h-[calc(100vh-20rem)]">
                  <p className="text-lg">{noData}</p>
                </div>
              )} */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
