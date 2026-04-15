import './App.css'

function App() {
  return (
  //  FRRAGEMENT 
  <> 
  <div> hey </div>
    <p>hey i AM ASHI</p>
    
    //props
    <Text display_text ="Hello"/>
    <Text display_text ="Hey"/>
    </>
  )
}

function Text({display_text}){
  return ( <div> <p>{display_text}</p> </div>)
}

export default App
