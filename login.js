import search, { bindSearch } from "./search.js"

let login = ()=>{
    return `
         <div class="login-container">
                       <form action="">
                         <h1>Login</h1>
                        <div>
                            <input type="text" placeholder="Enter email" name="email">
                        </div>
                        <div>
                            <input type="text" placeholder="Enter password" name="password">
                        </div>
                        <div>
                           <button>Login</button>
                        </div>
                       </form>
                    </div>
    `
}


export const bindLogin=()=>{
const slider=document.querySelector(".form-container>div:last-child")
const loginForm=document.querySelector(".login-container form")
const loginBtn=document.querySelector(".login-container div button")
const allLoginInp=document.querySelectorAll(".login-container input")
let loginDataObj={}
allLoginInp.forEach((inp)=>{
  inp.addEventListener('input',(e)=>{
    // console.log(e.target.value);
    loginDataObj[e.target.name]=e.target.value
    const star=document.createElement('div')
    let left = Math.trunc(Math.random()*(240-10)+10)
    let top = Math.trunc(Math.random()*(300-40)+40)
    // console.log(left);
    star.style.left=`${left}px`
    star.style.top=`${top}px`
    star.classList.add("star")
    slider.appendChild(star)
    setTimeout(()=>{
      star.remove()
    },1000)
  })
})

loginForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  // console.log(loginDataObj);
  (async()=>{
    const loader=document.createElement("div")

    try {
      // const loader=document.createElement("div")
      loader.classList.add("load")
      loginBtn.append(loader)
      let res=await fetch("http://localhost:3000/users")
      let data = await res.json()
      // console.log(data);
        if(data.length){
         let user= data.find((ele)=>ele.email==loginDataObj.email)
        //  console.log(user);
         if(user){
            if(user.password==loginDataObj.password){
              alert("login Success")
              root.innerHTML=search()
              bindSearch()
            }else{
              alert("incorrect password")
            }
         }else{
           alert("email does not exists")

         }
         
        }
    } catch (error) {
      console.log(error);
      
     alert("Something Went Wrong")
    }finally{
      loader.remove()      
    }
  })()
  
})


}
export default login