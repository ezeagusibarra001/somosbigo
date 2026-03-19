import { Switch } from "@headlessui/react";
import { classNames } from "@/utils/app/className";

interface Toggler {
  onChange: (value: boolean) => void;
  title: string;
  subtile?: string;
  value: boolean;
}

export default function Toggler({ onChange, title, subtile, value }: Toggler) {
  return (
    <Switch.Group as="div" className="flex gap-2 items-center justify-between">
      <span className="flex flex-grow flex-col">
        <Switch.Label
          as="span"
          className="text-sm md:text-base text-balance text-grey-500"
          passive
        >
          {title}
        </Switch.Label>
        <Switch.Description as="span" className="text-sm text-grey-500">
          {subtile}
        </Switch.Description>
      </span>
      <Switch
        checked={value}
        onChange={(value) => {
          onChange(value);
        }}
        className={classNames(
          value ? "bg-primary-500" : "bg-grey",
          "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        )}
      >
        <span
          aria-hidden="true"
          className={classNames(
            value ? "translate-x-5" : "translate-x-0",
            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
          )}
        />
      </Switch>
    </Switch.Group>
  );
}
