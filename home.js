import login, { bindLogin } from "./login.js"
import moving, { bindMoving } from "./moving.js"
import register,{bindRegister} from "./register.js"

let home = ()=>{
         setTimeout(()=>{
            const formContainer=document.querySelector(".form-container")

             bindMoving(formContainer)
             bindRegister()
             bindLogin()
         })
    return `
        <div class="main-container">
                <div class="form-container">
                  ${login()} 
                  ${register()} 
                  ${moving()}
                </div>
        </div>
    `
}

export default home