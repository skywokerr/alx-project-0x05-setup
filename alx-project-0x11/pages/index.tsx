import ImageCard from "@/components/common/ImageCard";
import { ImageProps } from "@/interfaces";
import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    try {
      const resp = await fetch('/api/generate-image', {
        method: 'POST',
        body: JSON.stringify({
          prompt
        }),
        headers: {
          'Content-type': 'application/json'
        }
      });

      if (!resp.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await resp.json();
      setIsLoading(false);
      
      // Update both the current image URL and add to generated images array
      setImageUrl(data?.message);
      setGeneratedImages((prev) => [...prev, { imageUrl: data?.message, prompt }]);
      setPrompt(""); // Clear the input after successful generation
    } catch (error) {
      console.error('Error generating image:', error);
      setIsLoading(false);
      
      // Fallback for demo purposes
      const fallbackUrl = `https://picsum.photos/seed/${Date.now()}/600/400`;
      setImageUrl(fallbackUrl);
      setGeneratedImages((prev) => [...prev, { imageUrl: fallbackUrl, prompt }]);
      setPrompt("");
    }
  };

  const handleImageClick = (imagePath: string) => {
    setImageUrl(imagePath);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading && prompt.trim()) {
      handleGenerateImage();
    }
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
            onKeyPress={handleKeyPress}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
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

        {/* Display current generated image */}
        {imageUrl && (
          <div className="mt-8 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4 text-center">Current Image</h3>
            <ImageCard 
              action={() => handleImageClick(imageUrl)} 
              imageUrl={imageUrl} 
              prompt={generatedImages.find(img => img.imageUrl === imageUrl)?.prompt || prompt} 
            />
          </div>
        )}

        {/* Display all generated images in a scrollable gallery */}
        {generatedImages.length ? (
          <div className="mt-12 w-full max-w-6xl">
            <h3 className="text-2xl font-bold text-center mb-6">Generated Images Gallery</h3>
            <div className="border-2 border-gray-300 rounded-lg p-4 bg-white shadow-lg">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-h-96 overflow-y-auto p-2">
                {generatedImages?.map(({ imageUrl, prompt }: ImageProps, index) => (
                  <div key={index} className="transform hover:scale-105 transition-transform duration-200">
                    <ImageCard
                      action={() => handleImageClick(imageUrl)}
                      imageUrl={imageUrl}
                      prompt={prompt}
                      width="w-full"
                      height="h-32"
                    />
                  </div>
                ))}
              </div>
              
              {/* Gallery statistics */}
              <div className="mt-4 pt-4 border-t border-gray-200 text-center">
                <p className="text-sm text-gray-600">
                  Total images generated: <span className="font-bold text-blue-600">{generatedImages.length}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Click on any thumbnail to view it in the main display
                </p>
              </div>
            </div>
          </div>
        ) : (
          // Show empty state when no images have been generated
          <div className="mt-12 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">No Images Generated Yet</h3>
              <p className="text-gray-600">
                Enter a prompt above and click "Generate Image" to create your first AI-generated image!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;