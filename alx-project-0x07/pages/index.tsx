import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateImage = async () => {
    console.log("Generating Images with prompt:", prompt);
    setIsGenerating(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsGenerating(false);
      alert(`Image generation for "${prompt}" would happen here!`);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center mt-8">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-8">
          Generate stunning images based on your prompts!
        </p>

        <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleGenerateImage}
            disabled={isGenerating || !prompt.trim()}
            className={`w-full p-3 text-white rounded-lg transition duration-200 ${
              isGenerating || !prompt.trim()
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isGenerating ? 'Generating...' : 'Generate Image'}
          </button>
        </div>

        {/* Placeholder for generated image */}
        <div className="mt-8 w-full max-w-md bg-white p-6 rounded-lg shadow-md text-center">
          <p className="text-gray-500">Generated image will appear here</p>
          <div className="mt-4 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <span className="text-gray-400">Image Preview</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;