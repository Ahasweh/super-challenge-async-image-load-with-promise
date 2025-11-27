
 async function preLoadImage(url) {
    
  return new Promise((resolve, reject)=> {
    const img = new Image()
    img.src = url
    img.alt = 'a beautiful scene'
    img.addEventListener('load',()=>resolve(img))
    img.addEventListener('error',()=>reject('img has not loaded'))
 })
    
}



try {

    const results =await preLoadImage('https://scrimba.ams3.cdn.digitaloceanspaces.com/assets/courses/gadvancedjs/scenic1.jpg')
    console.log(results)
    document.getElementById('image-container').appendChild(results)
}
catch (error){
    console.error(error)

}