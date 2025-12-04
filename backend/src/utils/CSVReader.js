const fs = require('fs');
const csv = require('csv-parser');
class CSVReader {
    static readFile(path) {
        return new Promise((resolve, reject) => {
            const employees = [];
            fs.createReadStream(path).pipe(csv()).on('data', (row) => {
                if (!row.Employee_Name || !row.Employee_EmailID) {
                    return reject(new Error("Invalid CSV Formt"))
                }
                if (row.Secret_Child_Name || row.Secret_Child_EmailID) {
                    return reject(new Error("This file already contains Secret Santa assignments! Please upload original employee list."));
                }
                employees.push(
                    {
                        name: row.Employee_Name.trim(),
                        emailid: row.Employee_EmailID.trim()
                    });

            }).on('end', () => resolve(employees)).on('error', () => reject(error))

        });
    }
}
module.exports = CSVReader