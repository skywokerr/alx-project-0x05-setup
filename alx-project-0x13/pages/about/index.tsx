const About: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">About ImageGen</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700 mb-4">
          ImageGen is a cutting-edge application that leverages artificial intelligence 
          to generate stunning images based on text prompts.
        </p>
        <p className="text-gray-700 mb-4">
          Our technology uses advanced machine learning models to understand your 
          descriptions and create unique, high-quality images in seconds.
        </p>
        <p className="text-gray-700">
          Whether you're an artist looking for inspiration, a designer needing quick 
          mockups, or just someone who wants to see their ideas come to life, 
          ImageGen is the perfect tool for you.
        </p>
      </div>
    </div>
  );
};

export default About;