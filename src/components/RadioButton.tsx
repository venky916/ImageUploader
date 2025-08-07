import React from "react";

type RadioButtonProps = {
  id: string;
  name: string;
  value: string;
  label?: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const RadioButton = ({
  id,
  name,
  value,
  label,
  checked,
  onChange,
}: RadioButtonProps) => {
  return (
    <div className="flex items-center space-x-2">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="
          size-6 appearance-none rounded-full border-[1.5px] border-neutral-200 bg-white
          relative  /* Required for pseudo-element */
          transition-colors duration-100
          
          hover:border-indigo-600
          checked:border-indigo-600

          /* Creates the inner circle */
          checked:before:content-[''] 
          checked:before:absolute 
          checked:before:size-4
          checked:before:rounded-full 
          checked:before:bg-indigo-600 
          checked:before:left-1/2 
          checked:before:top-1/2 
          checked:before:-translate-x-1/2 
          checked:before:-translate-y-1/2
        "
      />
      {label && (
        <label htmlFor={id} className="text-sm text-neutral-700">
          {label}
        </label>
      )}
    </div>
  );
};

export default RadioButton;
