import { useState, useEffect } from "react"
import "./mem.css"

export default function MemeMain(){
  const [meme, setMeme] = useState({
    topText: "One does not simply",
    bottomText: "Walk into mirdor",
    imageUrl: "http://i.imgflip.com/1bij.jpg"
  })
  const [allMemes, setAllMemes] = useState()
  const handleChange = (event) =>{
    const {value, name} = event.target
    setMeme(prev =>({
      ...prev,
      [name]: value
    }))
  }
  useEffect(() =>{
    fetch("https://api.imgflip.com/get_memes")
     .then(res => res.json())
     .then(data => setAllMemes(data.data.memes))
  },[])
    function getMemeImage() {
        const randomNumber = Math.floor(Math.random() * allMemes.length)
        const newMemeUrl = allMemes[randomNumber].url
        const newMemeName = allMemes[randomNumber].name
        setMeme(prevMeme => ({
            ...prevMeme,
            imageUrl: newMemeUrl,
            topText: newMemeName
        }))
    }
    console.log(allMemes)

  return(
    <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={meme.bottomText}
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
  )
}