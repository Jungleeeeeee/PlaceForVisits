
const mainForm = document.getElementById('mainForm')
const inputTitle = document.getElementById('dataTitleCard')
const inputText = document.getElementById('dataTextCard')
const inputPicture = document.getElementById('dataPictureCard')



const addButton = document.getElementsByClassName('addButton')
const deleteAllButton = document.getElementById('deleteAllCards')


const template = document.querySelector('template').content




const mainContainer = document.getElementById('containerCards')

let massiveCards = []

let dataUserTitle
let dataUserText
let file







let cloneTemplate = template.cloneNode(true)

let div = document.getElementsByClassName('divTemplate')
let title2 = cloneTemplate.querySelector('h2')
let text =  cloneTemplate.querySelector('p')
let img3 =  cloneTemplate.querySelector('img')
let deleteButton = document.getElementsByClassName('deleteButton')
const likeButton = document.getElementsByClassName('likeButton')


//Функция считывает данные из полей ввода:


  function funGetData(e){

    e.preventDefault()
    
dataUserTitle = inputTitle.value,
dataUserText = inputText.value,
file = inputPicture.files[0]
   
if( dataUserTitle.trim() === ''    && dataUserText.trim() === ''    && !file ){
  
  e.preventDefault()
  alert('введите данные')
}
else if(dataUserTitle.length > 10   || dataUserTitle.length < 5  ||  dataUserText.length < 10  ||  dataUserText.length > 30   || !file ){
  
  e.preventDefault()
  alert('Проверьте валидность полей, убедитесь, что заголовок не менее 5 или не более 10 символов или, что текст не менее 10 или, не более 30 символов, или проверьте выбранную фотографию')

}


else if(massiveCards.length === 48 ||  massiveCards.length > 48){

 e.preventDefault()
  alert('максимальное кол-во карточек')
}



else if( massiveCards.length > 0 && massiveCards.length < 48 ){
 
 e.preventDefault()
   massiveCards.push(dataUserTitle);
    massiveCards.push(dataUserText);
    massiveCards.push(file);

   
    console.log('Все данные:', massiveCards)
    
    mainContainer.appendChild(cloneTemplate)

}


else{
 
 e.preventDefault()
   massiveCards.push(dataUserTitle);
    massiveCards.push(dataUserText);
    massiveCards.push(file);

   
    console.log('Все данные:', massiveCards)
    
    mainContainer.appendChild(cloneTemplate)
      
}

   


}

function eventGetData(){
mainForm.addEventListener('submit', funGetData )

}
eventGetData()





//Создается новая карточка с контентом




function createData(e){




e.preventDefault()
  
  if(cloneTemplate){
     cloneTemplate = template.cloneNode(true)
    
    
  }



    if(title2){
    title2 = cloneTemplate.querySelector('h2')
    title2.classList.add('titleTemplate')
    title2.textContent = inputTitle.value
      }
      
   
    if(text){
    text =  cloneTemplate.querySelector('p')
    text.classList.add('textTemplate') 
    text.textContent = inputText.value
    }
   
    if(file && img3){
    
        
  
      img3 =  cloneTemplate.querySelector('img')
    const imgUrl = URL.createObjectURL(file)
    img3.classList.add('imgTemplate')
    img3.setAttribute('src', value = imgUrl) 
    }
     
    

 
    

}

function eventCreateData(){
mainForm.addEventListener('submit',  createData)

}
eventCreateData()



//удаление всех карточек
function deleteAllData(e) {
    if (e.target.classList.contains('deleteAllCards')) {
        if (massiveCards.length > 0) {
            while (mainContainer.lastChild) {
                mainContainer.removeChild(mainContainer.lastChild); 
            }
  massiveCards = []; 
        }
    }
}


function eventDeleteAllData(){
  deleteAllButton.addEventListener('click', deleteAllData)
}

eventDeleteAllData()



//удаление карточки

function deleteData(e){
 
            if (e.target.classList.contains('deleteButton')) {
                const divToRemove = e.target.closest('.divTemplate')
                if (divToRemove) {
              
                     divToRemove.remove()
                     massiveCards.pop() 
                     massiveCards.pop() 
                     massiveCards.pop() 
                }
            }
        
      }
  function eventDelete(){
    mainContainer.addEventListener('click', deleteData)
  }
eventDelete()


  function toggleData(e){
//переключение тем
 
  if(e.target.classList.contains('likeButton')){
      let divTem = e.target.closest('.divTemplate')
    if( divTem ){

divTem.classList.toggle('changeBackground')
     let titleTem = divTem.querySelector('h2')
    let textTem = divTem.querySelector('p')
    let delButTem = divTem.querySelector('button')
    let likeButTem = e.target


if(titleTem){
      
      titleTem.classList.toggle('changeText')
    }
    if(textTem){
      
      textTem.classList.toggle('changeText')
    }
    if(delButTem){
     
      delButTem.classList.toggle('changeButton')
    }
    if(likeButTem){
      likeButTem.classList.toggle('changeButton')
    }    

}}
}

function eventToggle(){
  mainContainer.addEventListener('click', toggleData)
}
eventToggle()