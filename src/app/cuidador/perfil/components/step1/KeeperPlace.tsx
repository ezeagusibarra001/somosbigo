import Col from "@/app/components/Col";
import Map from "@/app/components/Map";
import Places from "@/app/components/Places";
import Row from "@/app/components/Row";
import React from "react";
import { useKeeper } from "../../context/KeeperContext";
import Input from "@/app/components/Input";
import { AboutYouSchema } from "../../schemas/aboutYouSchema";

export default function KeeperPlace({
  errors,
}: {
  errors: Partial<Record<keyof AboutYouSchema, string>>;
}) {
  const { aboutYou, handleChange } = useKeeper();
  return (
    <div className="w-full">
      <Row>
        <Col>
          <div>
            <Places
              label="Dirección"
              noDescription
              onChange={(address) => {
                if (
                  address?.address !== "" &&
                  address?.address_components &&
                  address?.address_components.length > 0
                ) {
                  handleChange("aboutYou", {
                    address: address?.address,
                    // locality: address?.address_components.find((c) =>
                    //   c.types.includes("administrative_area_level_2")
                    // )?.short_name,
                    // province: address?.address_components.find((c) =>
                    //   c.types.includes("administrative_area_level_1")
                    // )?.short_name,
                    lat: address?.location?.lat?.toString(),
                    lng: address?.location?.lng?.toString(),
                  });
                }
              }}
              value={{
                address: aboutYou?.address || "",
                location: {
                  lat: +(aboutYou?.lat as string),
                  lng: +(aboutYou?.lng as string),
                },
                address_components: [],
              }}
            />
            <p className="text-red-500 text-xs mt-1">{errors.address}</p>
          </div>
          <Input
            label="Código postal"
            placeholder="A1234"
            value={aboutYou?.postalCode}
            onChange={(e) =>
              handleChange("aboutYou", { postalCode: e.target.value })
            }
            error={!!errors.postalCode}
            errorMessage={errors.postalCode}
          />
        </Col>
        <Col>
          <Map
            useUserLocation={false}
            location={{
              lat: +(aboutYou?.lat as string),
              lng: +(aboutYou?.lng as string),
            }}
            markerLocationType="ball"
          />
        </Col>
      </Row>
    </div>
  );
}
