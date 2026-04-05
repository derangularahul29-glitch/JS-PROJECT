import home from "./home.js"

// const slider=document.querySelector(".form-container>div:last-child")
// const formContainer=document.querySelector(".form-container")
// const registerForm=document.querySelector(".register-container form")
// const loginForm=document.querySelector(".login-container form")
// const registerBtn=document.querySelector(".register-container div button")
// const loginBtn=document.querySelector(".login-container div button")

// slider.addEventListener('click',(e)=>{
//   slider.classList.toggle("move")
//   slider.classList.toggle("borderRadius")
//   formContainer.classList.toggle("borderRadius")
// })

// const allRegisterInp=document.querySelectorAll(".register-container input")
// const allLoginInp=document.querySelectorAll(".login-container input")
// // console.log(allRegisterInp);
// let registerDataObj={}
// let loginDataObj={}
// allRegisterInp.forEach((inp)=>{
//   inp.addEventListener('input',(e)=>{
//     // console.log(e.target.value);
//     registerDataObj[e.target.name]=e.target.value
//     const star=document.createElement('div')
//     let left = Math.trunc(Math.random()*(240-10)+10)
//     let top = Math.trunc(Math.random()*(300-40)+40)
//     // console.log(left);
//     star.style.left=`${left}px`
//     star.style.top=`${top}px`
//     star.classList.add("star")
//     slider.appendChild(star)
//     setTimeout(()=>{
//       star.remove()
//     },1000)
//   })
// })


// allLoginInp.forEach((inp)=>{
//   inp.addEventListener('input',(e)=>{
//     // console.log(e.target.value);
//     loginDataObj[e.target.name]=e.target.value
//     const star=document.createElement('div')
//     let left = Math.trunc(Math.random()*(240-10)+10)
//     let top = Math.trunc(Math.random()*(300-40)+40)
//     // console.log(left);
//     star.style.left=`${left}px`
//     star.style.top=`${top}px`
//     star.classList.add("star")
//     slider.appendChild(star)
//     setTimeout(()=>{
//       star.remove()
//     },1000)
//   })
// })



// registerForm.addEventListener('submit',(e)=>{
//   e.preventDefault();
//   // console.log(registerDataObj);
//   (async()=>{
//     const loader=document.createElement("div")
//     try {
//       loader.classList.add("load")
//       registerBtn.append(loader)
//       let res=await fetch("http://localhost:3000/users",{
//       method:"POST",
//       body:JSON.stringify(registerDataObj)
    
//     })
//       if(res.status==201){
//         alert("Registered Successfully")
//       }else{
//         alert("Something Went Wrong")
//       }
      
//       console.log(res);
      
//     } catch (error) {
//       console.log(error);
      
//       alert("Something Went Wrong")
//     }finally{
//       loader.remove()
//     }
//   })()
  
// })




// loginForm.addEventListener('submit',(e)=>{
//   e.preventDefault();
//   console.log(loginDataObj);
//   (async()=>{
//     const loader=document.createElement("div")

//     try {
//       // const loader=document.createElement("div")
//       loader.classList.add("load")
//       loginBtn.append(loader)
//       let res=await fetch("http://localhost:3000/users")
//       let data = await res.json()
//       // console.log(data);
//         if(data.length){
//          let user= data.find((ele)=>ele.email==loginDataObj.email)
//          console.log(user);
//          if(user){
//             if(user.password==loginDataObj.password){
//               alert("login Success")
//             }else{
//               alert("incorrect password")
//             }
//          }else{
//            alert("email does not exists")

//          }
         
//         }
//     } catch (error) {
//       console.log(error);
      
//       alert("Something Went Wrong")
//     }finally{
//       loader.remove()      
//     }
//   })()
  
// })




//.............................

const root = document.querySelector("#root")

root.innerHTML=home()