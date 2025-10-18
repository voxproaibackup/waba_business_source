import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import {
  CloseOutlined,
  LeftOutlined,
  RightOutlined,
  DownloadOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
  ShareAltOutlined,
  StarOutlined,
  DeleteOutlined
} from '@ant-design/icons';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const GalleryOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #000;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  animation: ${fadeIn} 0.3s ease-out;
`;

const GalleryHeader = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.7), transparent);
  z-index: 10;

  .close-btn {
    font-size: 24px;
    color: white;
    cursor: pointer;
  }

  .media-info {
    flex: 1;
    color: white;

    .sender {
      font-size: 16px;
      font-weight: 500;
    }

    .date {
      font-size: 13px;
      opacity: 0.8;
    }
  }

  .actions {
    display: flex;
    gap: 20px;
    font-size: 22px;
    color: white;

    > * {
      cursor: pointer;
      opacity: 0.9;
      transition: opacity 0.2s;

      &:hover {
        opacity: 1;
      }
    }
  }
`;

const MediaViewport = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  touch-action: none;
  position: relative;
`;

const MediaContainer = styled.div`
  max-width: 100%;
  max-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: scale(${props => props.$zoom}) translate(${props => props.$panX}px, ${props => props.$panY}px);
  transition: transform ${props => props.$transitioning ? '0.3s' : '0s'} ease-out;
  cursor: ${props => props.$zoom > 1 ? 'grab' : 'default'};

  &:active {
    cursor: ${props => props.$zoom > 1 ? 'grabbing' : 'default'};
  }

  img {
    max-width: 100vw;
    max-height: 100vh;
    width: auto;
    height: auto;
    object-fit: contain;
    user-select: none;
    -webkit-user-drag: none;
  }

  video {
    max-width: 100vw;
    max-height: 100vh;
    width: auto;
    height: auto;
  }
`;

const NavigationButton = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.$left ? 'left: 20px;' : 'right: 20px;'}
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 10;

  &:hover {
    background: rgba(255,255,255,0.3);
    transform: translateY(-50%) scale(1.1);
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }
`;

const ZoomControls = styled.div`
  position: absolute;
  bottom: 120px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 10;
`;

const ZoomButton = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255,255,255,0.3);
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ThumbnailStrip = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  display: flex;
  gap: 8px;
  overflow-x: auto;
  background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
  animation: ${slideUp} 0.3s ease-out;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,0.3);
    border-radius: 2px;
  }
`;

const Thumbnail = styled.div`
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid ${props => props.$active ? '#25D366' : 'transparent'};
  opacity: ${props => props.$active ? 1 : 0.6};
  transition: all 0.2s;

  &:hover {
    opacity: 1;
    transform: scale(1.05);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .video-overlay {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 20px;
    color: white;
  }
`;

const MediaCaption = styled.div`
  position: absolute;
  bottom: 100px;
  left: 0;
  right: 0;
  padding: 16px 20px;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  color: white;
  text-align: center;
  font-size: 14px;
  line-height: 1.4;
`;

const MediaCounter = styled.div`
  position: absolute;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0,0,0,0.6);
  color: white;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 13px;
  backdrop-filter: blur(10px);
`;

export default function MediaGallery({
  media,
  initialIndex = 0,
  onClose,
  onDownload,
  onShare,
  onStar,
  onDelete
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const viewportRef = useRef(null);
  const thumbnailStripRef = useRef(null);

  const currentMedia = media[currentIndex];

  useEffect(() => {
    resetZoom();
  }, [currentIndex]);

  useEffect(() => {
    // Scroll thumbnail strip to show current thumbnail
    const strip = thumbnailStripRef.current;
    if (strip) {
      const thumbnail = strip.children[currentIndex];
      if (thumbnail) {
        thumbnail.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [currentIndex]);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < media.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleZoomIn = () => {
    setTransitioning(true);
    setZoom(Math.min(zoom * 1.5, 5));
    setTimeout(() => setTransitioning(false), 300);
  };

  const handleZoomOut = () => {
    setTransitioning(true);
    const newZoom = Math.max(zoom / 1.5, 1);
    setZoom(newZoom);
    if (newZoom === 1) {
      setPanX(0);
      setPanY(0);
    }
    setTimeout(() => setTransitioning(false), 300);
  };

  const resetZoom = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
    setTransitioning(false);
  };

  const handleDoubleClick = (e) => {
    if (zoom === 1) {
      setZoom(2.5);
      setTransitioning(true);
      setTimeout(() => setTransitioning(false), 300);
    } else {
      resetZoom();
      setTransitioning(true);
      setTimeout(() => setTransitioning(false), 300);
    }
  };

  const handleTouchStart = (e) => {
    if (zoom > 1 && e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - panX,
        y: e.touches[0].clientY - panY
      });
    }
  };

  const handleTouchMove = (e) => {
    if (isDragging && zoom > 1) {
      e.preventDefault();
      setPanX(e.touches[0].clientX - dragStart.x);
      setPanY(e.touches[0].clientY - dragStart.y);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - panX,
        y: e.clientY - panY
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      setPanX(e.clientX - dragStart.x);
      setPanY(e.clientY - dragStart.y);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload(currentMedia);
    } else {
      // Default download behavior
      const link = document.createElement('a');
      link.href = currentMedia.url;
      link.download = currentMedia.filename || 'download';
      link.click();
    }
  };

  const handleKeyPress = (e) => {
    switch(e.key) {
      case 'ArrowLeft':
        handlePrevious();
        break;
      case 'ArrowRight':
        handleNext();
        break;
      case 'Escape':
        onClose();
        break;
      case '+':
      case '=':
        handleZoomIn();
        break;
      case '-':
        handleZoomOut();
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, zoom]);

  return (
    <GalleryOverlay>
      <GalleryHeader>
        <CloseOutlined className="close-btn" onClick={onClose} />
        <div className="media-info">
          <div className="sender">{currentMedia.sender || 'Unknown'}</div>
          <div className="date">{currentMedia.date || new Date().toLocaleDateString()}</div>
        </div>
        <div className="actions">
          <StarOutlined onClick={() => onStar?.(currentMedia)} />
          <ShareAltOutlined onClick={() => onShare?.(currentMedia)} />
          <DownloadOutlined onClick={handleDownload} />
          <DeleteOutlined onClick={() => onDelete?.(currentMedia)} />
        </div>
      </GalleryHeader>

      <MediaCounter>
        {currentIndex + 1} / {media.length}
      </MediaCounter>

      <MediaViewport
        ref={viewportRef}
        onDoubleClick={handleDoubleClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <MediaContainer
          $zoom={zoom}
          $panX={panX}
          $panY={panY}
          $transitioning={transitioning}
        >
          {currentMedia.type === 'image' && (
            <img
              src={currentMedia.url}
              alt={currentMedia.caption || 'Media'}
              draggable={false}
            />
          )}
          {currentMedia.type === 'video' && (
            <video
              src={currentMedia.url}
              controls
              autoPlay
            />
          )}
        </MediaContainer>

        {currentIndex > 0 && (
          <NavigationButton $left onClick={handlePrevious}>
            <LeftOutlined />
          </NavigationButton>
        )}

        {currentIndex < media.length - 1 && (
          <NavigationButton onClick={handleNext}>
            <RightOutlined />
          </NavigationButton>
        )}

        {currentMedia.type === 'image' && (
          <ZoomControls>
            <ZoomButton onClick={handleZoomIn}>
              <ZoomInOutlined />
            </ZoomButton>
            <ZoomButton onClick={handleZoomOut}>
              <ZoomOutOutlined />
            </ZoomButton>
          </ZoomControls>
        )}
      </MediaViewport>

      {currentMedia.caption && (
        <MediaCaption>{currentMedia.caption}</MediaCaption>
      )}

      <ThumbnailStrip ref={thumbnailStripRef}>
        {media.map((item, index) => (
          <Thumbnail
            key={index}
            $active={index === currentIndex}
            onClick={() => setCurrentIndex(index)}
          >
            {item.type === 'image' && (
              <img src={item.url} alt="" />
            )}
            {item.type === 'video' && (
              <>
                <img src={item.thumbnail || item.url} alt="" />
                <div className="video-overlay">▶</div>
              </>
            )}
          </Thumbnail>
        ))}
      </ThumbnailStrip>
    </GalleryOverlay>
  );
}
