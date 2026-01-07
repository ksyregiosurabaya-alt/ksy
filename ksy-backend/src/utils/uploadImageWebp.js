import dotenv from "dotenv";
import sharp from "sharp";
import { supabase } from "../config/supabase.js";
import { v4 as uuidv4 } from "uuid";

dotenv.config();

export const uploadImageWebp = async (file, folder) => {
  if (!file) return null;

  const fileName = `${folder}/${uuidv4()}.webp`;
  const bucketName = process.env.SUPABASE_BUCKET_NAME;
  const webpBuffer = await sharp(file.filepath)
    .webp({ quality: 80 })
    .toBuffer();

  const { error } = await supabase.storage
    .from(bucketName)
    .upload(fileName, webpBuffer, {
      contentType: "image/webp",
    });

  if (error) throw error;

  const { data } = supabase.storage.from(bucketName).getPublicUrl(fileName);

  return data.publicUrl;
};
