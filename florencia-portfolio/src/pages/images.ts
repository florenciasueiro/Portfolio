export function imageUrl(
  prompt: string,
  image_size: "square" | "portrait_4_3" | "landscape_16_9"
) {
  const encoded = encodeURIComponent(prompt);
  return `https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encoded}&image_size=${image_size}`;
}

export default function ImagesPage() {
  return null;
}
