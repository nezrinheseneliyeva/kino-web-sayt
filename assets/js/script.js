
// let istifadeciAdi =  prompt("adiniz nədir?");
//  alert("xosgeldiniz");
// console.log("istifadeci:", istifadeciAdi);

// let sual = confirm("sekli silmek istediyinizden eminsiniz?");
// if (sual) {
//     alert("sekil silindi");
// }
// else{
//    alert("sekil silinmedi"); 
// }

// console.log(sual);

// let istifadeciAdi = prompt("yasiniz necedir");

// if (istifadeciAdi >= 18) {
//      let sorgu = confirm("Qaydaları qəbul edirsiniz?")
//      console.log(sorgu);
     
// }
// else{
//     alert("giris qadagandir!")
// }


// let number= [4, 9, 1, 25, 7];
// let maxNumber = Math.max(...number);
// console.log(maxNumber);

// let list = ["javascript"];
// console.log(list.join("javascript"));

// let number= [4, 9, 1, 25, 7];
// for (let i = 0; i < number.length; i++) {
//     const element = number[i];
//    if (element%2==0) {
//     console.log(element  +'cutdur');
    
//    }
    
//     else{
//         console.log(element +'tekdir');
        
//     }
// }

// sum = 0;

// for (let i = 0; i <= 100; i++) {
//  sum += i;
// console.log(sum);

// }

// let deyer = [-2, 5, 0, 7, -1, 9];


// for (let i = 0; i < deyer.length; i++) {
//     let element = deyer[i];
//     if (element >= 0) {
//         console.log(element + " " + "musbetdir");
        
//     }
//     else{
//         console.log(element + " " +"menfidir");
        
//     }
// }


// const key_input= document.getElementById('key_input');


// key_input.addEventListener('keydown', function(nezrin){

//     document.getElementById("paraqraf").innerHTML = nezrin.key

// });

// key_input.addEventListener('keyup', function(nezrin){

//     document.getElementById("paraqraf").innerHTML = nezrin.key

// });

const slider_photo=document.querySelector('#slider_photo');
const button_groups=document.querySelector('#button_groups');
const button_groups1=document.querySelector('#button_groups1');
const slider_title=document.querySelector('#slider_title');
const prive_button=document.querySelector('#prive_button');
const next_button=document.querySelector('#next_button');
const sliderDesc=document.querySelector('#slider-desc');
const photo =document.querySelector('#photo');
const container2=document.querySelector('#container2');

let sliderIndex= 0;
let sliderInterval = null;


const sliderData =[
    {
        url:"https://cinemastercard.az/site/assets/files/0/39/80/958/poster.jpg",
       
    },
      {
        url:"https://cinemastercard.az/site/assets/files/0/40/28/713/poster.jpg",
      
    },
      {
        url:"https://cinemastercard.az/site/assets/files/0/40/60/191/poster.jpg",
     
    }
   
];


const nextSlider =function(){

 if(sliderIndex < sliderData.length -1){
sliderIndex++;
 }
 else{
  sliderIndex=0
 }

uiCreate()
}


const prevSlider =function(){

  if (sliderIndex>0) {

     sliderIndex --;
  }
  else{
    sliderIndex = sliderData.length -1
  }
 
  uiCreate()
}


button_groups.addEventListener('click',function(e){

const element = e.target.parentElement.tagName === 'BUTTON' ? e.target.parentElement :e.target;
if(element.tagName ==='BUTTON'){

  const navigation = element.getAttribute('data-nav');

  if(navigation === 'prev'){
prevSlider()
  }
  else if(navigation === 'next'){
nextSlider()
  }
}

});

const intervalSlider = function () {
   sliderInterval = setInterval(function() {
    nextSlider();
}, 2000);
}


const uiCreate= function () {
  const slider= sliderData[sliderIndex];
  console.log(slider);
  
 if(slider){
photo.src = slider.url

 }
  
};


button_groups.addEventListener('mouseover',function(){
  clearInterval( sliderInterval)
});

button_groups.addEventListener('mouseout',function(){
intervalSlider();
});

uiCreate();

 

const next_page = document.getElementById('next_page');
const ilk_sehife = document.getElementById('ilk_sehife');
const ana_sehife = document.getElementById('ana_sehife');
const film_sehife = document.getElementById('container2');


if (next_page) {
    next_page.addEventListener('click', function () {
        if (film_sehife && ana_sehife) {
            ana_sehife.style.display = 'none';   
            film_sehife.style.display = 'block';
          document.body.style.backgroundColor ='#541308'

        }
    });
}


if (ilk_sehife) {
    ilk_sehife.addEventListener('click', function () {
        if (film_sehife && ana_sehife) {
            film_sehife.style.display = 'none';   
            ana_sehife.style.display = 'block';  
              document.body.style.backgroundColor ='#141414'
        }
    });
}


