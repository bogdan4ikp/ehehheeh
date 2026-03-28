import React, { useState, useRef } from 'react';
import { Lock, Unlock, EyeOff, Upload, Image as ImageIcon, Maximize, Minimize, Eye } from 'lucide-react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

export default function App() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [uiVisible, setUiVisible] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageSrc(url);
      setIsLocked(false);
      setUiVisible(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-black overflow-hidden touch-none select-none">
      {!imageSrc ? (
        <div className="flex flex-col items-center justify-center h-full text-white">
          <ImageIcon className="w-24 h-24 mb-8 text-gray-500" />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-medium transition-colors"
          >
            <Upload className="w-6 h-6" />
            Загрузить изображение
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
        </div>
      ) : (
        <>
          <TransformWrapper
            disabled={isLocked}
            initialScale={1}
            minScale={0.1}
            maxScale={10}
            centerOnInit
            wheel={{ step: 0.1 }}
            pinch={{ step: 5 }}
          >
            {({ zoomIn, zoomOut, resetTransform }) => (
              <React.Fragment>
                <TransformComponent 
                  wrapperStyle={{ width: '100vw', height: '100vh' }}
                  contentStyle={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <img
                    src={imageSrc}
                    alt="Uploaded"
                    className="pointer-events-none"
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                </TransformComponent>

                {uiVisible && (
                  <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start bg-gradient-to-b from-black/50 to-transparent pointer-events-none z-10">
                    <div className="flex flex-col gap-2 pointer-events-auto">
                      <button
                        onClick={() => setIsLocked(!isLocked)}
                        className={`p-3 rounded-full backdrop-blur-md transition-colors shadow-lg ${
                          isLocked 
                            ? 'bg-red-500 text-white hover:bg-red-600' 
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                        title={isLocked ? "Разблокировать" : "Заблокировать"}
                      >
                        {isLocked ? <Lock className="w-6 h-6" /> : <Unlock className="w-6 h-6" />}
                      </button>

                      {!isLocked && (
                        <div className="flex flex-col gap-2 mt-4">
                          <button
                            onClick={() => zoomIn()}
                            className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white backdrop-blur-md transition-colors shadow-lg"
                            title="Увеличить"
                          >
                            <Maximize className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => zoomOut()}
                            className="p-2 bg-white/20 hover:bg-white/30 rounded-full text-white backdrop-blur-md transition-colors shadow-lg"
                            title="Уменьшить"
                          >
                            <Minimize className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-2 pointer-events-auto">
                      <button
                        onClick={() => setUiVisible(false)}
                        className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors shadow-lg"
                      >
                        <EyeOff className="w-5 h-5" />
                        <span className="text-sm font-medium">Скрыть иконку замка</span>
                      </button>
                      <button
                        onClick={() => {
                          setImageSrc(null);
                          resetTransform();
                        }}
                        className="px-4 py-2 bg-red-500/80 hover:bg-red-600/80 backdrop-blur-md rounded-full text-white text-sm font-medium transition-colors shadow-lg mt-2"
                      >
                        Закрыть фото
                      </button>
                    </div>
                  </div>
                )}
              </React.Fragment>
            )}
          </TransformWrapper>

          {!uiVisible && (
            <button
              onClick={() => setUiVisible(true)}
              className="absolute bottom-6 right-6 p-4 bg-white/10 hover:bg-white/30 rounded-full text-white/50 hover:text-white backdrop-blur-md transition-all z-20 shadow-lg"
              title="Показать управление"
            >
              <Eye className="w-6 h-6" />
            </button>
          )}
        </>
      )}
    </div>
  );
}
