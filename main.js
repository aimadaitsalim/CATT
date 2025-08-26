let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');
let mood = 'creat';
let tmp ;



// get total
function gettotal()
{ 
if(price.value != ''){
    let result = ( +price.value + +taxes.value + +ads.value ) - +discount.value;
    total.innerHTML = result;
    total.style.background = '#040';

}else{
    total.innerHTML ='';
    total.style.background = '#a00d02';
}
}
// create prudact
let dataPro;
if(localStorage.product != null){
    dataPro = JSON.parse(localStorage.product)
}else{
    dataPro = [];
}



submit.onclick = function(){
    gettotal()
    let newPro = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
     } 

     if(title.value != ''&& price.value != ''&& category.value != '' ){
        if( mood === 'creat'){
            if(newPro.count > 1){
                for(let i = 0; i < newPro.count;i++){ 
                    dataPro.push(newPro);
                }
             }else{
                dataPro.push(newPro);
            }
         }
         clearData()

     }
     else{
        dataPro [ tmp ] = newPro;
        mood  = 'creat';
        submit.innerHTML = 'creat';
        count.style.display = 'block';
     }
 

     //save localstorage
    
     localStorage.setItem('product', JSON.stringify(dataPro)) 

   
     showData() 
}

// clear data    
function clearData()
{
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.value = '';
    count.value = '';
    category.value = '';
}  
//read data

function showData()
{
    let table  = '';
    for(let i = 0; i <  dataPro.length; i++)
        table += `
           <tr>
                <td>${i +1}</td>
                <td>${dataPro[i].title}</td> 
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].count}</td>
                <td>${dataPro[i].category}</td>
                 <td><button onclick="UpdateData(${i})" id="update">update</button></td>  
                <td><button onclick="deleteData(${i})" id="DELETE">DELETE</button></td>
                     
            </tr>
                 
    `

document.getElementById('tbody').innerHTML = table ;

let btnDelete = document.getElementById('delete');
if (dataPro.length > 0) {
    btnDelete.innerHTML = `
    <button onclick="deleteAll()">DELETE ALL (${dataPro.length}) </button>
    `
 }else{
    btnDelete.innerHTML = '';
 }
deleteData()  

}
showData()



function deleteData()
{

    
    
}
//deleteAll
function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}

// count 
//updat
function UpdateData(i)
{
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    total.value = dataPro[i].total;
    gettotal()
    count.style.display = 'none';
    category.value = dataPro[i].category;
    submit.innerHTML = 'UPDATE';
    mood = 'update';
    tmp = i;








    
    scroll({
        top: 0,
        behavior: 'smooth'
    })
}
//search b id
let searchmood ='title';
 
function search111(id)
{
    let search = document.getElementById('search')
    if ( id == 'searchtitle'){
        searchmood = 'title';

        


    }else{
        searchmood = 'category';
   

    }
    search.placeholder = 'search By s ' + searchmood;

    search.focus();
}
function search222(value)
{
    let table ='';
    if ( searchmood == 'title'){
        for(let i = 0 ; i < dataPro.length ; i++){
            if( dataPro[i].title.includes(value.toLowerCase())){
                table += `
                <tr>
                     <td>${i}</td>
                     <td>${dataPro[i].title}</td>
                     <td>${dataPro[i].price}</td>
                     <td>${dataPro[i].taxes}</td>
                     <td>${dataPro[i].ads}</td>
                     <td>${dataPro[i].discount}</td>
                     <td>${dataPro[i].total}</td>
                     <td>${dataPro[i].count}</td>
                     <td>${dataPro[i].category}</td>
                      <td><button onclick="UpdateData(${i})" id="update">update</button></td>  
                     <td><button onclick="deleteData(${i})" id="DELETE">DELETE</button></td>
                          
                 </tr>
                      
         `  
            }
        }

    }
    
   
    else{
        let table ='';
        if ( searchmood == 'category'){
            for(let i = 0 ; i < dataPro.length ; i++){
                if( dataPro[i].titles.includes(value)){
                    table += `
                    <tr>
                         <td>${i}</td>
                         <td>${dataPro[i].title}</td>
                         <td>${dataPro[i].price}</td>
                         <td>${dataPro[i].taxes}</td>
                         <td>${dataPro[i].ads}</td>
                         <td>${dataPro[i].discount}</td>
                         <td>${dataPro[i].total}</td>
                         <td>${dataPro[i].count}</td>
                         <td>${dataPro[i].category}</td>
                          <td><button onclick="UpdateData(${i})" id="update">update</button></td>  
                         <td><button onclick="deleteData(${i})" id="DELETE">DELETE</button></td>
                              
                     </tr>
                          
             `  
                }
            }
    
        }

    }
    document.getElementById('tbody').innerHTML = table ;
}