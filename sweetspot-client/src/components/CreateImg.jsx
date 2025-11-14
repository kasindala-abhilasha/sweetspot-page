import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import "../index.css"; // Tailwind CSS

const CreateImg = forwardRef(({ onImagesGenerated, isModal = false }, ref) => {
  const [prompt, setPrompt] = useState("");
  const [imageUrls, setImageUrls] = useState([]);
  const [loading, setLoading] = useState(false);

  const variations = [
    "realistic photography, cinematic lighting",
    "cartoon, vibrant colors, playful",
    "watercolor painting, soft tones",
    "3D render, detailed, modern",
    "minimalist, flat design, aesthetic",
  ];

  // Expose methods to parent component
  useImperativeHandle(ref, () => ({
    generateImages: generateImage,
    reset: () => {
      setPrompt("");
      setImageUrls([]);
      setLoading(false);
    },
    getCurrentPrompt: () => prompt
  }));

  useEffect(() => {
    if (!prompt) {
      setImageUrls([]);
      return;
    }

    // Only auto-generate if not in modal mode
    if (!isModal) {
      const delayDebounce = setTimeout(() => {
        generateImage();
      }, 800); // debounce typing

      return () => clearTimeout(delayDebounce);
    }
  }, [prompt, isModal]);

  const generateImage = async () => {
    if (!prompt.trim()) {
      if (isModal) {
        alert('Please enter a description for your cake design');
      }
      return;
    }

    setLoading(true);

    try {
      const cakePrompt = `cake, dessert, ${prompt}`;

      const urls = variations
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(
          (style) =>
            `https://image.pollinations.ai/prompt/${encodeURIComponent(
              cakePrompt + ", " + style
            )}`
        );

      setTimeout(() => {
        setImageUrls(urls);
        setLoading(false);
        
        // Pass generated images to parent (QuickDrawModal)
        if (onImagesGenerated) {
          const imageData = urls.map(url => ({
            url,
            prompt: prompt
          }));
          onImagesGenerated(imageData);
        }
      }, 1500);
    } catch (error) {
      console.error(error);
      alert("Error generating image");
      setLoading(false);
    }
  };

  // If used in modal, return a simplified interface
  if (isModal) {
    return (
      <div className="space-y-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && generateImage()}
            placeholder="Describe your cake design (e.g., 'chocolate birthday cake with roses')"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[rgba(224,99,99,0.85)] text-sm"
          />
          <button
            onClick={generateImage}
            disabled={loading || !prompt.trim()}
            className="bg-[rgba(224,99,99,0.85)] text-white px-6 py-3 text-sm font-medium hover:bg-red-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Generating...' : 'Generate'}
          </button>
        </div>
        <p className="text-xs text-gray-500">
          Describe your ideal cake and our AI will generate design variations for you
        </p>
        
        {/* Loading State */}
        {loading && (
          <div className="text-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[rgba(224,99,99,0.85)] mx-auto mb-2"></div>
            <p className="text-gray-500 text-sm animate-pulse">Generating cake variations...</p>
          </div>
        )}
      </div>
    );
  }

  // Original standalone component UI
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">
        AI Cake Generator
      </h1>

      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter cake style or theme..."
        className="border border-gray-400 p-3 rounded w-64 sm:w-96 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {loading && (
        <div className="mt-6 text-gray-500 animate-pulse">
          Generating variations...
        </div>
      )}

      {imageUrls.length > 0 && !loading && (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {imageUrls.map((url, idx) => (
            <img
              key={idx}
              src={url}
              alt={`Cake Variation ${idx + 1}`}
              className="w-64 sm:w-72 rounded shadow-lg border border-gray-300"
            />
          ))}
        </div>
      )}
    </div>
  );
});

CreateImg.displayName = 'CreateImg';

export default CreateImg;