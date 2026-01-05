import React from 'react';

interface MediaItem {
  id: number;
  url: string;
  type: 'image' | 'video';
}

interface MediaUploaderProps {
  existingMedia: MediaItem[];
  newMediaFiles: File[];
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveNewMedia: (index: number) => void;
  onRemoveExistingMedia: (id: number) => void;
}

const MediaUploader: React.FC<MediaUploaderProps> = ({ 
  existingMedia, 
  newMediaFiles, 
  onFileChange, 
  onRemoveNewMedia, 
  onRemoveExistingMedia 
}) => {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">Media (Images/Videos)</label>
      <div className="mb-4 p-4 border-2 border-dashed rounded-lg">
        <input 
          type="file" 
          multiple 
          onChange={onFileChange} 
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-saffron-50 file:text-saffron-700 hover:file:bg-saffron-100" 
        />
      </div>

      {/* Previews for existing and new media */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {/* Existing Media */}
        {existingMedia.map((media) => (
          <div key={media.id} className="relative group">
            {media.type === 'image' ? (
              <img src={media.url} alt="Existing media" className="h-24 w-24 object-cover rounded-md" loading="lazy" onError={(e: any) => { e.currentTarget.onerror = null; e.currentTarget.src = '/placeholder.svg'; }} />
            ) : (
              <video src={media.url} className="h-24 w-24 object-cover rounded-md" />
            )} 
            <button 
              type="button"
              onClick={() => onRemoveExistingMedia(media.id)}
              className="absolute top-0 right-0 bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            >
              &times;
            </button>
          </div>
        ))}

        {/* New Media Previews */}
        {newMediaFiles.map((file, index) => (
          <div key={index} className="relative group">
            {file.type.startsWith('image/') ? (
              <img src={URL.createObjectURL(file)} alt="New media preview" className="h-24 w-24 object-cover rounded-md" />
            ) : (
              <video src={URL.createObjectURL(file)} className="h-24 w-24 object-cover rounded-md" />
            )}
            <button 
              type="button"
              onClick={() => onRemoveNewMedia(index)}
              className="absolute top-0 right-0 bg-red-600 text-white rounded-full h-6 w-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaUploader;
