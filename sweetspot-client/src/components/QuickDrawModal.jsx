import React, { useState, useRef, useEffect } from 'react';
import CreateImg from './CreateImg';

const QuickDrawModal = ({ showModal, onClose, onImageSelect }) => {
  const [selectedImageForPreview, setSelectedImageForPreview] = useState(null);
  const [generatedImages, setGeneratedImages] = useState([]);
  const createImgRef = useRef(null);

  // Listen for generated images from CreateImg component
  useEffect(() => {
    const handleImageGeneration = (images) => {
      setGeneratedImages(images);
    };

    // This will be called when CreateImg generates images
    if (createImgRef.current && createImgRef.current.onImagesGenerated) {
      createImgRef.current.onImagesGenerated = handleImageGeneration;
    }
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && createImgRef.current) {
      // Trigger image generation in CreateImg component
      createImgRef.current.generateImages();
    }
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImageForPreview(imageUrl);
  };

  const handleSelectImage = (imageUrl, prompt) => {
    // Create a mock model object similar to existing models
    const generatedModel = {
      id: `generated_${Date.now()}`,
      name: `AI Generated: ${prompt}`,
      image: imageUrl,
      category: 'AI Generated'
    };
    
    onImageSelect(generatedModel);
    handleClose();
  };

  const handleClose = () => {
    setGeneratedImages([]);
    setSelectedImageForPreview(null);
    if (createImgRef.current) {
      createImgRef.current.reset(); // Reset CreateImg component
    }
    onClose();
  };

  if (!showModal) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">QuickDraw - AI Cake Generator</h2>
              <button
                onClick={handleClose}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            {/* CreateImg Component Integration */}
            <div className="mb-6">
              <CreateImg 
                ref={createImgRef}
                onImagesGenerated={setGeneratedImages}
                isModal={true}
              />
            </div>

            {/* Generated Images Display */}
            {generatedImages.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {generatedImages.map((imageData, idx) => (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <img
                      src={imageData.url}
                      alt={`Generated Cake ${idx + 1}`}
                      className="w-full h-48 object-cover cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => handleImageClick(imageData.url)}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=300&fit=crop&auto=format';
                      }}
                    />
                    <div className="p-3 text-center">
                      <button
                        onClick={() => handleSelectImage(imageData.url, imageData.prompt)}
                        className="bg-[rgba(224,99,99,0.85)] text-white px-4 py-2 text-sm font-medium hover:bg-red-600 rounded transition-colors w-full"
                      >
                        Select This Design
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Image Preview Modal */}
      {selectedImageForPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-60">
          <div className="relative max-w-3xl max-h-[90vh] overflow-hidden">
            <button
              onClick={() => setSelectedImageForPreview(null)}
              className="absolute top-4 right-4 text-white text-2xl z-10 bg-black bg-opacity-50 rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-75"
            >
              ×
            </button>
            <img
              src={selectedImageForPreview}
              alt="Preview"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <button
                onClick={() => {
                  // Find the current prompt from CreateImg component
                  const currentPrompt = createImgRef.current?.getCurrentPrompt?.() || 'Custom Design';
                  handleSelectImage(selectedImageForPreview, currentPrompt);
                }}
                className="bg-[rgba(224,99,99,0.85)] text-white px-6 py-3 text-sm font-medium hover:bg-red-600 rounded-lg transition-colors"
              >
                Select This Design
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickDrawModal;