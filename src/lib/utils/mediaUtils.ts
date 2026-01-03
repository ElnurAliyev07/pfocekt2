export const isImageUrl = (url: string): boolean => {
  return /\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(url);
};

export const isVideoUrl = (url: string): boolean => {
  return /\.(mp4|mov|avi|mkv|webm|ogg)$/i.test(url);
};
  