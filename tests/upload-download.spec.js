const {test, expect}=require('@playwright/test'); // to import test from playwright


// import excel dependencies into your file 
const Exceljs = require ('exceljs');

async function writeExcelTest(searchText,replaceText,change,filePath) // await works only if code is defined inside an async function
{

    
    const workbook= new Exceljs.Workbook();

    //path of excel filw to open
    // tell javascript to wait until excel file is opened , then proceed // so we are putting it inside a promise

    await workbook.xlsx.readFile(filePath) 
        const worksheet = workbook.getWorksheet('Sheet1');//to open which sheet in the excel workbook

        const output =await readExcel(worksheet,searchText);
        const cell = worksheet.getCell(output.row,output.column+change.colChange); // to go to a particular cell number using row and column
        cell.value =replaceText; //  replace that cell content with our word

        await workbook.xlsx.writeFile(filePath); // to save the workbook with our changes made

}

async function readExcel(worksheet,searchText) {

    let output ={row:-1,column:-1}; // defining an object for row and column
    worksheet.eachRow((row,rowNumber) => // to iterate each row of the sheet
        {
            row.eachCell((cell,colNumber)=> // to iterate each column of the sheet
            {
                if(cell.value==searchText)
                {
                    output.row=rowNumber; // updating row and column of pur word in the object
                    output.column=colNumber;
                }
            })
        })
    return output;
}



test('Upload download excel validation',async({page})=>
{
    const textSearch ="Mango";
    const updateValue ='350';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/');

    const filePath='C:/Users/Admin/Downloads/download.xlsx';

    const downloadPromise = page.waitForEvent('download') // defining download to happen in a variable
    await page.getByRole('button',{name:'Download'}).click();
    const download = await downloadPromise;

    await download.saveAs(filePath);//Save the downloaded file to your path
    // wait for download event to get completed , then proceed to read and edit excel file
    
    await writeExcelTest("Mango",updateValue,{rowChange:0,colChange:2},filePath); // calling the function
    
    //upload file from windows cant be handled in playwright , use inbuilt function for this
    await page.locator('#fileinput').setInputFiles(filePath);
    //.setInputFiles works only if the HTML code has component type="file"
    const textLocator = await page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({has:textLocator}) //in which row you find textLocator word , get the locator of that entire row
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue); //assertion to check whether data got updated on the page
    //here instead of page.locator , we are using locator chaining -> row.locator to search only inside that particular row



})
         
 


    

        



 