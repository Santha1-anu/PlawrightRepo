
const XLSX=require('xlsx')//importing installed node js library
function getData(){
    const workbook=XLSX.readFile('TestData/ApplicationData.xlsx')//TO OPEN THE FILE,with this method help they use the path to open file
const sheet=workbook.Sheets['loginpage']
const data=XLSX.utils.sheet_to_json(sheet)//this method to convert excel sheet to javascript format
return data
}
module.exports={getData}//import this getdata method in other files
