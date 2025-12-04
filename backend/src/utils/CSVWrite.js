const createCsvWriter = require('csv-writer').createObjectCsvWriter;
class CSVWriter {
  static async writefunc(filePath, assignments) {
    const csvWriter = createCsvWriter({
      path: filePath,
      header: [
        { id: 'Employee_Name', title: 'Employee_Name' },
        { id: 'Employee_EmailID', title: 'Employee_EmailID' },
        { id: 'Secret_Child_Name', title: 'Secret_Child_Name' },
        { id: 'Secret_Child_EmailID', title: 'Secret_Child_EmailID' }
      ]
    });
 await csvWriter.writeRecords(assignments);
  }
}

module.exports = CSVWriter;
