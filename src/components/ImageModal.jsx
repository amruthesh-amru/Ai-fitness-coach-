import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import { generateImage } from "../utils/imageApi";

const ImageModal = ({ isOpen, onClose, description, type }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadImage = async () => {
    setLoading(true);
    try {
      const url = await generateImage(description, type);
      setImageUrl(url);
    } catch (error) {
      console.error("Error loading image:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && description) {
      loadImage();
    }
  }, [isOpen, description]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
        onClick={onClose}
      >
        <div
          className="card max-w-2xl w-full relative animate-slide-up"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <h3 className="text-xl font-bold mb-4 pr-12">{description}</h3>

          <div className="relative w-full h-96 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
            {loading ? (
              <div className="flex flex-col items-center">
                <Loader2
                  className="animate-spin text-primary-600 mb-2"
                  size={48}
                />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Generating image...
                </p>
              </div>
            ) : imageUrl ? (
              <img
                src={imageUrl}
                alt={description}
                className="w-full h-full object-cover"
              />
            ) : (
              <p className="text-gray-500">Failed to load image</p>
            )}
          </div>

          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 text-center">
            AI-generated visualization of{" "}
            {type === "exercise" ? "exercise" : "meal"}
          </p>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default ImageModal;
