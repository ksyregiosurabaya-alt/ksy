require("dotenv").config();
const sharp = require("sharp");
const supabase = require("../config/supabase");
const parseForm = require("../utils/parseForm");
const translateError = require("../utils/errorTranslator");

exports.uploadEditorImage = async (req, res) => {
  try {
    const { files } = await parseForm(req);

    const file = files.image[0];
    if (!file) return res.status(400).json({ message: "No image" });

    const fileName = `editor/${crypto.randomUUID()}.webp`;
    const bucketName = process.env.SUPABASE_BUCKET_NAME;
    const webpBuffer = await sharp(file.filepath)
      .webp({ quality: 80 })
      .toBuffer();

    const { error } = await supabase.storage
      .from(bucketName)
      .upload(fileName, webpBuffer, {
        contentType: "image/webp",
      });

    if (error) return res.status(500).json({ message: translateError(error) });

    const { data } = supabase.storage.from(bucketName).getPublicUrl(fileName);

    res.json({ url: data.publicUrl });
  } catch (error) {
    res.status(500).json({ message: translateError(error) });
  }
};
