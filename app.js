const MainTi = document.querySelector('#main-title')
const SeBtn = document.querySelector('#bg-color-btn')

const BodyC = document.querySelector('body')
//3
const PraQ = document.querySelector('p')
//4
const AllEl = document.querySelectorAll('.highlight-title')

// const liHome = document.querySelector('li')
// const ulHome = document.querySelector('ul')

// 1
MainTi.textContent = 'Welcome to the Cozy Cafe'
MainTi.style.textAlign = 'center'

// 2
SeBtn.addEventListener('click', function(){
    BodyC.style.backgroundColor = 'lightsteelblue'
})

// 3

PraQ.textContent = 'Life happens, coffee helps.'

// 4

// AllEl.style.fontStyle = 'italic'

//5 

// liHome.textContent = 'Rose Cake'
// BodyC.append(liHome)

const liEl = document.querySelector('#past-menu-items')
const li = document.createElement('li')

li.textContent = 'Rose Cake'
liEl.append(li)

//6 

const LiSp = document.querySelector('#cafe-specialties')
const LiTwo = document.createElement('li')

LiTwo.textContent = 'Karak'
LiSp.append(LiTwo)

//7 

const blogOne = document.querySelector('.blog-post').parentElement
const newD = document.createElement('div')
const newH3 = document.createElement('h3')
newH3.textContent = 'Karak Tea Tasting Event'

const newP = document.createElement('p')
newP.textContent = 'Join us at our karak tea tasting event'

newD.append(newH3)
newD.append(newP)

blogOne.append(newD)
