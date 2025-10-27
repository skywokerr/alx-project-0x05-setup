import ImageCard from "@/components/common/ImageCard";
import { ImageProps } from "@/interfaces";
import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setIsLoading(true);
    setError("");
    
    try {
      const resp = await fetch('/api/generate-image', {
        method: 'POST',
        body: JSON.stringify({
          prompt: prompt.trim()
        }),
        headers: {
          'Content-type': 'application/json'
        }
      });

      if (!resp.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await resp.json();
      
      if (data.message) {
        const newImage: ImageProps = {
          imageUrl: data.message,
          prompt: prompt
        };
        
        setImageUrl(data.message);
        setGeneratedImages(prev => [...prev, newImage]);
        setPrompt(""); // Clear the prompt after successful generation
      } else {
        throw new Error('No image URL received from API');
      }
    } catch (error) {
      console.error('Error generating image:', error);
      setError('Failed to generate image. Please try again.');
      
      // Fallback: Use placeholder image for demo purposes
      const fallbackImage: ImageProps = {
        imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
        prompt: prompt
      };
      setImageUrl(fallbackImage.imageUrl);
      setGeneratedImages(prev => [...prev, fallbackImage]);
      setPrompt("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageClick = (imagePath: string) => {
    console.log("Image clicked:", imagePath);
    // You can add additional functionality here, like opening the image in a new tab
    window.open(imagePath, '_blank');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading && prompt.trim()) {
      handleGenerateImage();
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center w-full max-w-4xl">
        <h1 className="text-4xl font-bold mb-2">AI Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-8 text-center">
          Generate stunning AI images based on your text prompts using GPT-4!
        </p>

        {/* Input Section */}
        <div className="w-full max-w-2xl bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="mb-4">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe the image you want to generate... (e.g., 'a sunset over mountains with a lake')"
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              disabled={isLoading}
            />
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>
          <button
            onClick={handleGenerateImage}
            disabled={isLoading || !prompt.trim()}
            className={`w-full p-4 rounded-lg transition duration-200 font-semibold text-lg ${
              isLoading || !prompt.trim()
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                Generating Image...
              </div>
            ) : (
              'Generate Image 🎨'
            )}
          </button>
        </div>

        {/* Latest Generated Image */}
        {imageUrl && (
          <div className="w-full max-w-2xl mb-12">
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Your Generated Image</h2>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <ImageCard 
                action={handleImageClick} 
                imageUrl={imageUrl} 
                prompt={generatedImages[generatedImages.length - 1]?.prompt || prompt} 
              />
            </div>
          </div>
        )}

        {/* Generated Images Gallery */}
        {generatedImages.length > 0 && (
          <div className="w-full">
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
              Image Gallery ({generatedImages.length} generated)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedImages.map((image, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <ImageCard
                    action={handleImageClick}
                    imageUrl={image.imageUrl}
                    prompt={image.prompt}
                    width="300px"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        {generatedImages.length === 0 && !isLoading && (
          <div className="mt-12 bg-blue-50 p-6 rounded-lg max-w-2xl">
            <h3 className="text-xl font-semibold mb-3 text-blue-800">💡 Tips for better images:</h3>
            <ul className="text-blue-700 list-disc list-inside space-y-2">
              <li>Be descriptive and specific about what you want</li>
              <li>Include details about colors, style, and composition</li>
              <li>Mention the mood or atmosphere you're looking for</li>
              <li>Example: "A serene landscape painting of a mountain lake at sunset with vibrant orange and purple skies"</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;