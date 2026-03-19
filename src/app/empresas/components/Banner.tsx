interface Props {
  title: string;
  text: string;
}

export default function Banner({ title, text }: Props) {
  const makeTextBold = (text: string) => {
    return text.replace(
      /SomosBigo/g,
      '<span class="font-bold">SomosBigo</span>'
    );
  };

  return (
    <div className="bg-primary-500mx-auto w-full flex flex-col gap-4 p-8 text-center items-center">
      <h2 className="text-primary-800 text-2xl font-semibold font-regular">
        {title}
      </h2>
      <p
        className="text-white text-base font-light"
        dangerouslySetInnerHTML={{ __html: makeTextBold(text) }}
      ></p>
    </div>
  );
}
