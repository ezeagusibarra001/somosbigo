import Icon from "@/app/components/Icon";
import { LocationType } from "@/types/global.types";

export const locationTypeComponent = (locationType?: LocationType) => {
  if (locationType === "casa-con-parque") {
    return (
      <>
        <div className="w-6">
          <Icon name="casaConParque" />
        </div>
        <p className="text-black text-sm font-regular">Casa con parque</p>
      </>
    );
  }
  if (locationType === "casa") {
    return (
      <>
        <div className="w-6">
          <Icon name="casa" />
        </div>
        <p className="text-black text-sm font-regular">Casa</p>
      </>
    );
  }
  if (locationType === "departamento") {
    return (
      <>
        <div className="w-6">
          <Icon name="departamento" />
        </div>
        <p className="text-black text-sm font-regular">Departamento</p>
      </>
    );
  }
  if (locationType === "departamento-con-balcon") {
    return (
      <>
        <div className="w-6">
          <Icon name="departamento" />
        </div>
        <p className="text-black text-sm font-regular">
          Departamento con balcón
        </p>
      </>
    );
  }
};
