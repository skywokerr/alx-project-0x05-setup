import ImageCard from "@/components/common/ImageCard";
import { ImageProps } from "@/interfaces";
import { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateImage = async () => {
    console.log("Generating Images");
    setIsLoading(true);
    
    // Simulate image generation with a timeout
    setTimeout(() => {
      const mockImageUrl = `https://picsum.photos/seed/${Date.now()}/600/400`;
      const newImage: ImageProps = {
        imageUrl: mockImageUrl,
        prompt: prompt
      };
      
      setImageUrl(mockImageUrl);
      setGeneratedImages(prev => [...prev, newImage]);
      setIsLoading(false);
      setPrompt(""); // Clear the prompt after generation
    }, 2000);
  };

  const handleImageClick = (imagePath: string) => {
    console.log("Image clicked:", imagePath);
    // You can add additional functionality here, like opening a modal
    alert(`Image URL: ${imagePath}`);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images based on your prompts!
        </p>

        <div className="w-full max-w-md">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleGenerateImage}
            disabled={isLoading || !prompt.trim()}
            className={`w-full p-3 rounded-lg transition duration-200 ${
              isLoading || !prompt.trim()
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isLoading ? "Loading..." : "Generate Image"}
          </button>
        </div>

        {/* Display latest generated image */}
        {imageUrl && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4 text-center">Latest Generated Image</h2>
            <ImageCard 
              action={handleImageClick} 
              imageUrl={imageUrl} 
              prompt={generatedImages[generatedImages.length - 1]?.prompt || prompt} 
            />
          </div>
        )}

        {/* Display all generated images in a gallery */}
        {generatedImages.length > 0 && (
          <div className="mt-12 w-full">
            <h2 className="text-2xl font-semibold mb-6 text-center">Generated Images Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedImages.map((image, index) => (
                <ImageCard
                  key={index}
                  action={handleImageClick}
                  imageUrl={image.imageUrl}
                  prompt={image.prompt}
                  width="300px"
                />
              ))}
            </div>
          </div>
        )}

        {/* Statistics */}
        {generatedImages.length > 0 && (
          <div className="mt-8 p-4 bg-white rounded-lg shadow-md">
            <p className="text-lg text-gray-700">
              Total images generated: <span className="font-bold">{generatedImages.length}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;