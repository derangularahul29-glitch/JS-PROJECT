let register=()=>{
    return `
         <div class="register-container">
                       <form action="">
                         <h1>Register</h1>
                        <div>
                            <input type="email" placeholder="Enter email" name="email">
                        </div>
                        <div>
                            <input type="password" placeholder="Enter password" name="password">
                        </div>
                        <div>
                           <button>Register</button>
                        </div>
                       </form>
                    </div>
    `

 
}

 export  const bindRegister=()=>{
const slider=document.querySelector(".form-container>div:last-child")
const registerForm=document.querySelector(".register-container form")
const registerBtn=document.querySelector(".register-container div button")
const allRegisterInp=document.querySelectorAll(".register-container input") 
let registerDataObj={}
allRegisterInp.forEach((inp)=>{
  inp.addEventListener('input',(e)=>{
    // console.log(e.target.value);
    registerDataObj[e.target.name]=e.target.value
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

registerForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  // console.log(registerDataObj);
  if(!registerDataObj.email||!registerDataObj.password){
    alert("all details are mandatory")
    return
  }
  (async()=>{
    const loader=document.createElement("div")
    try {
      loader.classList.add("load")
      registerBtn.append(loader)
      let res=await fetch("http://localhost:3000/users",{
      method:"POST",
      body:JSON.stringify(registerDataObj)
    
    })
      if(res.status==201){
        alert("Registered Successfully")
      }else{
        alert("Something Went Wrong")
      }
      
      console.log(res);
      
    } catch (error) {
      console.log(error);
      
      alert("Something Went Wrong")
    }finally{
      loader.remove()
    }
  })()
  
})
    }

export default register