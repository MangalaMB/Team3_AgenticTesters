
import XLSX from "xlsx";

export class ExcelReader {

  constructor(filePath) {

    this.workbook = XLSX.readFile(filePath);

  }

  getExcelData(sheetName, testCase) {

    const worksheet = this.workbook.Sheets[sheetName];

    if (!worksheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }

    const data = XLSX.utils.sheet_to_json(worksheet);

    const row = data.find((row) => row.TestCase === testCase);

    if (!row) {
      throw new Error(`Test case "${testCase}" not found`);
    }

    return row;
  }
}
