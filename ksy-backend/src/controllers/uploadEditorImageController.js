import dotenv from "dotenv";
import sharp from "sharp";
import { supabase } from "../config/supabase.js";
import { v4 as uuidv4 } from "uuid";
import formidable from "formidable";

dotenv.config();

export const uploadEditorImage = async (req, res) => {
  try {
    const form = formidable({ multiples: false });

    form.parse(req, async (err, fields, files) => {
      console.log(files);
      if (err) return res.status(400).json({ message: err.message });

      const file = files.image[0];
      if (!file) return res.status(400).json({ message: "No image" });

      const fileName = `editor/${uuidv4()}.webp`;
      const bucketName = process.env.SUPABASE_BUCKET_NAME;
      const webpBuffer = await sharp(file.filepath)
        .webp({ quality: 80 })
        .toBuffer();

      const { error } = await supabase.storage
        .from(bucketName)
        .upload(fileName, webpBuffer, {
          contentType: "image/webp",
        });

      if (error) return res.status(500).json({ message: error.message });

      const { data } = supabase.storage.from(bucketName).getPublicUrl(fileName);

      res.json({ url: data.publicUrl });
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
