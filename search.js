let search = () => {
    return `<h1>I am search page</h1>
        <form>
            <input type="text" name="query">  
            <button>Click</button>
            <div class="data-holder">

            </div>
        </form>  
    `
}

export const bindSearch = () => {
    const inp = document.querySelector("input[name='query']")
    const form = document.querySelector("form")
    const dataHolder=document.querySelector(".data-holder")
    
    let searchDataObj = {}
    
    inp.addEventListener('input', (e) => {
        searchDataObj[e.target.name] = e.target.value
    })

    form.addEventListener('submit', (e) => {
        e.preventDefault()

        const url = 'https://travel-advisor.p.rapidapi.com/locations/v2/search?currency=USD&units=km&lang=en_US';
        const options = {
            method: 'POST',
            headers: {
                'x-rapidapi-key': '92df7b8d7emsh14d5ae87e6573c0p12e7f9jsndf1d83102ad8',
                'x-rapidapi-host': 'travel-advisor.p.rapidapi.com',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                query: searchDataObj.query,
                updateToken: ''
            })
        };

        (async () => {
            try {
                let res = await fetch(url, options)
                let data = await res.json()
                
                // console.log(data);
                
                const sections = data.data.AppPresentation_queryAppSearch.sections;

                const names = sections
                    .filter(s => s.__typename === "AppPresentation_SingleCard")
                    .filter(s => s.appSearchCardContent?.cardTitle) 
                    .map(s =>{
                const card = s.appSearchCardContent

                    const photo = card.cardPhoto?.sizes?.urlTemplate 
                        || card.thumbnail?.photo?.photoSizes?.[0]?.url
                        || null

              
                    const photoUrl = photo 
                        ? photo.replace('{width}', '400').replace('{height}', '300') 
                        : null

                    return `<h1>${card.cardTitle?.string}</h1>`
                        // location: card.primaryInfo?.text,
                        // rating: card.bubbleRating?.rating || null,
                        // reviews: card.bubbleRating?.numberReviews?.string || null,
                        // type: card.labels?.[0]?.text?.string || "DESTINATION",
                        // photo: photoUrl,
                        // isSaved: card.isSaved ?? null,
                        // snippet: card.descriptiveText?.text?.text || null,
                        // url: card.cardLink?.route?.url || null,
                    
                                }); 

                            // console.log(names.join(","));
                            dataHolder.innerHTML=names.join("")

                        } catch (error) {
                            console.error('Error:', error)
                        }
                    })()
    })
}

export default search