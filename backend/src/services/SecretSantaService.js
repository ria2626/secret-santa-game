class SecretSantaService {
  static createAssignment(employees) {
    const n = employees.length;
    if (n < 2) {
      throw new Error('At least 2 employees are required for Secret Santa');
    }
    const assignments = employees.map((emp, i) => {
      const child = employees[(i + 1) % n];
      return {
        Employee_Name: emp.name,
        Employee_EmailID: emp.emailid,
        Secret_Child_Name: child.name,
        Secret_Child_EmailID: child.emailid,
      };
    });

    return assignments;
  }
}

module.exports = SecretSantaService;
