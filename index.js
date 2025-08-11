import { renderProducts } from "./food/food.js";

document.addEventListener('DOMContentLoaded', renderProducts);


const sDel = document.getElementById('self-delivery');
const Del = document.getElementById('delivery');
const adderss = document.getElementById('address')
    adderss.style.marginLeft = '21vh'
    adderss.style.display = 'block';
    adderss.style.position = 'absolute';
    adderss.style.marginTop = '-10vh';
    adderss.style.fontSize = '1.7vh';


function selfDelivery() {
    
    sDel.addEventListener('click', () => {
        sDel.style.backgroundColor = '#0011ff';
        sDel.style.color = 'white';
        sDel.style.border =  '1px solid #2f00ff';
        sDel.style.transition = 'background 1s'
        Del.style.backgroundColor = 'white'
        Del.style.border =  '1px solid rgb(255, 255, 255)';
        Del.style.color = 'black';

        
        adderss.innerHTML = '📍г.Новороссийск, Видова 167А';
        adderss.style.marginTop = '0vh'
        adderss.style.transition = '0.5s'
        setTimeout(() => {
            adderss.style.color = 'blue';
            adderss.style.fontSize = '2vh';
        }, 300);
        setTimeout(() => {
            adderss.style.color = 'black';
            adderss.style.fontSize = '1.7vh';
        }, 700);
               
    })
}
function delivery() {
    Del.addEventListener('click', () => {
        Del.style.backgroundColor = '#0011ff';
        Del.style.color = 'white';
        Del.style.border =  '1px solid #2f00ff';
        Del.style.transition = 'background 1s'
        sDel.style.backgroundColor = 'white'
        sDel.style.border =  '1px solid rgb(255, 255, 255)';
        sDel.style.color = 'black';

        adderss.innerHTML = ''
    })
}
selfDelivery()
delivery()









