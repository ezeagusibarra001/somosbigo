import Col from "@/app/components/Col";
import Item from "@/app/components/Item";
import RadioButtonsGroup from "@/app/components/RadioButtonsGroup";
import { useApp } from "@/context/AppContext";
import React from "react";

export default function ServiceExcecutions() {
  const { form, setForm } = useApp();

  return (
    <Col gap="xs">
      <Item label="¿Cuantas veces al día necesitas el servicio?">
        <RadioButtonsGroup
          name={"serviceExecutions"}
          options={[
            {
              label: "Una vez al día",
              value: "1",
            },
            {
              label: "Dos veces al día",
              value: "2",
            },
            {
              label: "Tres veces al día",
              value: "3",
            },
          ]}
          selectedValue={form.howMany}
          onChange={(value) => {
            setForm({ ...form, howMany: value });
          }}
        />
      </Item>
    </Col>
  );
}
