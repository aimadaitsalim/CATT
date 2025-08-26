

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
let tmp;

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
//creat prudact
let tadaPro ;
if(localStorage.product != null){
    tadaPro = JSON.parse(localStorage.product)
 }else{
    tadaPro = [];
 }


submit.onclick = function ()
{
    let lastPro = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }
    if(mood === 'creat'){
        if(lastPro.count > 1){
            for(let i = 0; i <lastPro.count;i++ )
            tadaPro.push(lastPro)
    
        }else{ 
           tadaPro.push(lastPro) }
    }else{
        tadaPro[tmp] = lastPro;
        mood = 'creat';
        count.style.display = 'block';
        submit.innerHTML = 'creat'
    }
    //save localstorage
    localStorage.setItem('product', JSON.stringify(tadaPro))
    clearData()
    showData()
}
function clearData(){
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
    for(let i = 0; i <  tadaPro.length; i++)
        table += `
        <tr>
            <td>${i}</td>
            <td>${tadaPro[i].title}</td>
            <td>${tadaPro[i].price}</td>
            <td>${tadaPro[i].taxes}</td>
            <td>${tadaPro[i].ads}</td>
            <td>${tadaPro[i].discount}</td>
            <td>${tadaPro[i].total}</td>
            <td>${tadaPro[i].count}</td>
            <td>${tadaPro[i].category}</td>
            <td><button onclick=" UpdateData( ${i} )" id="update">update</button></td>  
            <td><button onclick="deleteData( ${i} )" id="DELETE">DELETE</button></td>
     
        </tr>
                 
    `
    document.getElementById('tbody').innerHTML = table ;

}





//function deleteData(i)
//{
    //tadaPro.splace(i,1);
    //localStorage.product = JSON.stringify(tadaPro)
  //  readData()
//}//
 function DeleteAll()
{
    localStorage.clear()
    tadaPro.splice(0)
    readData()


}

//update
function UpdateData(i)
 {
    
        title.value = tadaPro[i].title;
        price.value =  tadaPro[i].price;
        taxes.value =  tadaPro[i].taxes;
        ads.value =  tadaPro[i].ads;
        discount.value =  tadaPro[i].discount;
        total.value =  tadaPro[i].total
        gettotal()
        count.value =  tadaPro[i].count;
        category.value =  tadaPro[i].category;
        count.style.display = 'none';
        submit.innerHTML = 'Update';
        mood = 'Update';
        tmp = i;
        
    scroll({
        top: 0,
        behavior: 'smooth'
    })


    

}



