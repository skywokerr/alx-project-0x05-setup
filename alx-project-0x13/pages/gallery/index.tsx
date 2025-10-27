const Gallery: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>
      <p className="text-gray-600">Browse through our collection of generated images.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
            <span className="text-gray-400">Image {item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;