//read using row and column
const XLSX=require('xlsx') //xlsx library import to read and write the rxcel
function getCellData(row,column){
const workbook=XLSX.readFile('TestData/ApplicationData.xlsx')//workbook represent entire file of the excel,called readfile method used to excel file in our system,TestData is the folder name,aplication data is the file name
const sheet=workbook.Sheets['loginpage']//to assign the sheet to a variable sheet
const cellvalue=XLSX.utils.encode_cell({ //encode cell function is used to fetch row based and column data and to convert to our format.from 1 based indexing(calender) to 0 based indexing(javascript)
    r:row-1, //javascript takes the cell number starting frm 0.Always it one less to each cell number.
    c:column-1
})
const cell=sheet[cellvalue]//to fetch each cell address and store the cell variable and to retrieve it we give cellvalue
return cell?cell.v:undefined  //ternary operator,similar to if else ,the cell value get stored in v and undefined means if no value it wont get displayed
/*{
 if(cell)
return cell.v
}
else{
return undefined
}*/
}
module.exports={getCellData}//to access in other files