

async function getImagePromise(url){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        const img = new Image()
        img.src= url
        img.alt = 'a beautiful scene'
        img.addEventListener('load', () => resolve(img))
        img.addEventListener('error', () => reject(new Error(`Failed to load image ${url}`)))
        
        },500)
    })
}


const images =[
    'https://scrimba.com/links/advancedjs-resources-images-scenic1',
    'https://scrimba.com/links/advancedjs-resources-images-scenic2',
    'https://scrimba.com/links/advancedjs-resources-images-scenic3',

]


async function preLoadImages(imageURLArr) {
    const imgContainer = document.getElementById('img-container')
    const uploadContainer = document.getElementById('upload-container')
    const promises = imageURLArr.map(url => getImagePromise(url))

    try{
        const results = await Promise.all(promises)
        console.log("All images loaded successfully")
        console.log(promises)
        uploadContainer.style.display='none'
        results.forEach((img) => {
            imgContainer.appendChild(img)
            console.log(img)
            
        });

    }catch(error){
        console.log(error)
    }

}


preLoadImages(images)



 



