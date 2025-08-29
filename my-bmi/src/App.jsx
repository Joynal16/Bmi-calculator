import { useState } from "react"
import './App.css';
function App() {
  
  const [weight, setWeight]=useState(0);
  const [height, setHeight]=useState(0);
  const [bmi, setBmi]=useState('');
  const [message, setMessage]=useState('');
  

  const handleWeightChange = (e) => {
    setWeight(e.target.value)
  }

  const handleHeightChange = (e) => {
    setHeight(e.target.value)
  }

  let calBmi =(e)=>{
    e.preventDefault();
    if (weight ==0 || height ==0){
      alert('Please enter valid weight and height')
    }else{
      let bmi = (weight/ (height*height)*703)
      setBmi(bmi.toFixed(1));

      if(bmi<250){
        setMessage('you are underweight')
      }else if(bmi>=25 && bmi<30){
         setMessage('you are a healthy weight')
      }else{
        setMessage('you are overweight')
      }
    }
  }

  let reload =()=>{
    window.location.reload()
  }


  return (
    <div className="App">
 
  <div className="container">
    <h2>BMI Calculator</h2>
    <form onSubmit={calBmi}>

      <div>
         <label>Weight (ibs)</label>
         <input type="text" placeholder="Enter weight value" value={weight} onChange={handleWeightChange}/>
      </div>

      <div>
         <label>Height (in)</label>
         <input type="text" placeholder="Enter Height value" value={height} onChange={handleHeightChange}/>
      </div>

      <div>
        <button className="btn" type="submit">Submit</button>
        <button className="btn btn-outline" onClick={reload} type="submit">Reload</button>
      </div>

      <div className="center">
        <h3>Your BMI is:{bmi}</h3>
        <p>{message}</p>  
      </div>

    </form>
  </div>





    </div>
  )
}

export default App
