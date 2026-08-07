function Heading({ title, tagline }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-1">
        {title}
      </h1>
      <p className="text-sm text-gray-500">
        {tagline}
      </p>
    </div>
  )
};

export default Heading;