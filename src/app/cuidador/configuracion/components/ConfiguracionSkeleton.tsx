import CardWrapper from "@/app/search/keeper/components/CardWrapper";

export default function ConfiguracionSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Header Skeleton */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-9 h-9 bg-gray-200 rounded-full animate-pulse" />
          <div>
            <div className="h-7 w-40 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="h-4 w-64 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Columna Izquierda Skeleton */}
          <div className="flex flex-col gap-6">
            {/* Card Accesos rápidos Skeleton */}
            <CardWrapper className="p-0">
              <div className="p-4 border-b border-gray-100">
                <div className="h-5 w-32 bg-gray-200 rounded animate-pulse" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg animate-pulse" />
                  <div className="flex-1">
                    <div className="h-4 w-32 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-3 w-48 bg-gray-200 rounded animate-pulse" />
                  </div>
                  <div className="w-5 h-5 bg-gray-200 rounded animate-pulse" />
                </div>
              </div>
            </CardWrapper>

            {/* Card MercadoPago Skeleton */}
            <CardWrapper className="p-0">
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="h-5 w-36 bg-gray-200 rounded animate-pulse" />
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
                </div>
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded animate-pulse" />
                  <div>
                    <div className="h-4 w-28 bg-gray-200 rounded animate-pulse mb-2" />
                    <div className="h-3 w-40 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
                <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse" />
                <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-10 w-full bg-gray-200 rounded-md animate-pulse" />
              </div>
            </CardWrapper>
          </div>

          {/* Columna Derecha Skeleton */}
          <div className="flex flex-col gap-6">
            {/* Card Plus Skeleton */}
            <div className="rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-white/30 rounded animate-pulse" />
                <div className="h-6 w-36 bg-white/30 rounded animate-pulse" />
              </div>
              <div className="h-4 w-full bg-white/20 rounded animate-pulse mb-6" />
              <div className="space-y-3 mb-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-white/30 rounded animate-pulse" />
                    <div className="h-3 w-48 bg-white/20 rounded animate-pulse" />
                  </div>
                ))}
              </div>
              <div className="h-12 w-full bg-white/40 rounded-lg animate-pulse" />
            </div>

            {/* Card Info Skeleton */}
            <CardWrapper className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-lg animate-pulse" />
                <div className="flex-1">
                  <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-2" />
                  <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                  <div className="h-3 w-3/4 bg-gray-200 rounded animate-pulse mt-1" />
                </div>
              </div>
            </CardWrapper>
          </div>
        </div>
      </div>
    </div>
  );
}
