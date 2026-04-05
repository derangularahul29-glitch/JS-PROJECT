let moving = ()=>{

    return `
        <div class="moving-container" >

        </div>
    `
}

export const bindMoving=(formContainer)=>{
    
    const slider=document.querySelector(".form-container>div:last-child")
    slider.addEventListener('click',(e)=>{
    slider.classList.toggle("move")
    slider.classList.toggle("borderRadius")
    formContainer.classList.toggle("borderRadius")
    })
}

export default moving