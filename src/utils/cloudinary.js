
const publicAsset = (assetPath) =>
    `${import.meta.env.BASE_URL}${assetPath.replace(/^\/+/, "")}`;

export const cloudinaryImage = publicAsset;
export const cloudinaryVideo = publicAsset;
