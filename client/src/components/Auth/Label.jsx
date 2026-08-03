function Label({htmlFor,label}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-medium text-gray-800"
    >
      {label}
    </label>
  );
}

export default Label;