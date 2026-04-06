// Write a Node.js script that uses the URL module to extract values 
// from the following URL:
// https://abc.com/data.txt?m1=Congrats&m2=Node+Test&m3=Best#D
// one
// The program should fetch the file name from the URL, create a file 
// with that name, and write the following content into the file using the 
// values from the URL:
// Congrats!
// Node Test
// #Done
const http=require('http');
const url=require('url');
const myURL='https://abc.com/data.txt?m1=Congrats&m2=Node+Test&m3=Best#D';
const parsedURL=url.parse(myURL,true);
const m1=parsedURL.query.m1;
const m2=parsedURL.query.m2;
const m3=parsedURL.query.m3;
const hash=parsedURL.hash;
const filename="."+parsedURL.pathname;
const fileContent=`${m1}!\n${m2}\n${hash}`;
const fs=require('fs');
fs.writeFileSync(filename,fileContent);
console.log(`File ${filename} created with content:\n${fileContent}`);
