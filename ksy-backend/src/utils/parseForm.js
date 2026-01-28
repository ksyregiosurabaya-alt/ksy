const formidable = require("formidable").IncomingForm;

const parseForm = (req) =>
  new Promise((resolve, reject) => {
    const form = new formidable();
    form.parse(req, (err, fields, files) => {
      if (err) return reject(err);
      resolve({ fields, files });
    });
  });

module.exports = parseForm;
