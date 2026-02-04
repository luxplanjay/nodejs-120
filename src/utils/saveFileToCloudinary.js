import { Readable } from "node:stream";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  secure: true,
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const saveFileToCloudinary = async (buffer, userId) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "students-app/avatars",
        resource_type: "image",
        public_id: `avatar_${userId}`,
        overwrite: true,
      },
      (err, result) => {
        err ? reject(err) : resolve(result);
      },
    );
    Readable.from(buffer).pipe(uploadStream);
  });
};

// userId > avatar_123qwezxc
// 1 > avatar_123qwezxc.png
// 2 > avatar_123qwezxc.png
// 3 > avatar_123qwezxc.png
// <input type="file" name="avatar" />
