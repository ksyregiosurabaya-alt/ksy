require("dotenv").config();
const sharp = require("sharp");
const supabase = require("../config/supabase");

const uploadImageWebp = async (file, folder) => {
  try {
    if (!file) return null;

    const fileName = `${folder}/${crypto.randomUUID()}.webp`;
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
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = uploadImageWebp;
