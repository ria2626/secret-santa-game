const path = require('path');
const fs = require('fs');
const csvReader = require('../utils/CSVReader');
const csvWriter = require('../utils/CSVWrite');
const secretService = require('../services/SecretSantaService')
const generateAssignment = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" })
  }

  try {
    const employess = await csvReader.readFile(req.file.path);

    fs.unlinkSync(req.file.path);
    if (employess.length > 0) {
      const sample = employess[0];
      console.log("sample",sample);
      if (sample.Secret_Child_Name || sample.Secret_Child_EmailID) {
        return res.status(400).json({
          message: "Invalid CSV! Please upload only employee list without assignments."
        });
      }
         employess.forEach((e) => {
      if (!e.name || !e.emailid.includes("@")) {
        return res.status(400).json({
          message: "CSV contains invalid name or email!"
        });
      }
    });
    }
    if (employess.length < 2) {
      return res.status(400).json({
        message: "At least 2 employees required for Secret Santa!"
      });
    }
 
    const employeeAssignment = secretService.createAssignment(employess);
    const outputFileName = `assignments_${Date.now()}.csv`;
    const outputPath = path.join(__dirname, '../../output', outputFileName);
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    await csvWriter.writefunc(outputPath, employeeAssignment);
    res.download(outputPath);
  } catch (error) {
    return res.status(500).json({ message: error.message});
  }
}

module.exports = { generateAssignment };