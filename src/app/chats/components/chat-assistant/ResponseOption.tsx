import React from "react";

interface ResponseOptionProps {
  text: string;
  onClick: () => void;
}

const ResponseOption: React.FC<ResponseOptionProps> = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-full text-sm transition-colors"
    >
      {text}
    </button>
  );
};

export default ResponseOption;
