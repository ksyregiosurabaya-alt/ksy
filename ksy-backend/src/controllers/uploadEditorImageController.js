require("dotenv").config();
const sharp = require("sharp");
const supabase = require("../config/supabase");
const uuidv4 = require("uuid");
const formidable = require("formidable").IncomingForm;

exports.uploadEditorImage = async (req, res) => {
  try {
    const form = new formidable({ multiples: false });

    form.parse(req, async (err, fields, files) => {
      if (err) return res.status(400).json({ message: err.message });

      const file = files.image[0];
      if (!file) return res.status(400).json({ message: "No image" });

      const fileName = `editor/${uuidv4.v4()}.webp`;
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
