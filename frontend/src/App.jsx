import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'


function App() {
  const [userdata, setuserdata] = useState(null)
  const [loading, setloading] = useState(false)
  const [error, seterror] = useState(null) 
  const [searchId, setsearchId] = useState('')     
  const [submittedId, setsubmittedId] = useState(null) 
  const [darkMode, setDarkMode] = useState(false) 

  // Dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [darkMode])

  const fetchUserData = (id) => {
    setloading(true)
    seterror(null)
    setuserdata(null)

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`User id ${id} not found`)
        }
        return res.json()
      })
      .then(data => {
        console.log("your ID is", data.id)
        console.log("your name is", data.name)
        console.log("your email is", data.email)
        setuserdata(data)
        setloading(false)
      })
      .catch((err) => {
        console.log("Sorry! your api was not working", err)
        setloading(false)
        seterror(err.message)
      })
  }

  useEffect(() => {
    if (submittedId !== null) {
      fetchUserData(submittedId)
    }
  }, [submittedId])

  // input handle
  const handleform = (e) => {
    e.preventDefault()
    const id = parseInt(searchId)
    if (id >= 1 && id <= 10) {
      setsubmittedId(id)
      seterror(null)  
    } else {
      seterror("Please enter a valid user id between 1 and 10")
      setuserdata(null)
    }
  } 

  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={`App ${darkMode ? 'dark-theme' : ''}`}>
      {/* Dark Mode  Button */}
      <div className="text-end p-3">
        <button 
          onClick={toggleDarkMode} 
          className={`btn ${darkMode ? 'btn-light' : 'btn-dark'} rounded-circle`}
          style={{ width: '50px', height: '50px', position: 'fixed', top: '20px', right: '20px', zIndex: 1000 }}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>

      <h1 className="display-4 text-center">API Testing</h1>
      <br/>
      
      <form onSubmit={handleform}>
        <input 
          className="form-control w-50 mx-auto mb-3 inputcng"
          type="number" 
          placeholder="Enter user ID 1 to 10" 
          value={searchId} 
          onChange={(e) => setsearchId(e.target.value)} 
          min="1"
          max="10"
        />
        <div className="text-center">
          <button type="submit" className="btn btn-primary px-5 hello">GET User Data</button>
        </div>
      </form>
      <br/>

      {/* Loading  */}
      {loading && (
        <div className="card p-4 mx-auto text-center" style={{ maxWidth: '500px' }}>
          <h2 className="text-primary">Loading user data for ID: {submittedId}</h2>
          <h4>⏳ Please wait...</h4>
        </div>
      )}

      {/* Error  */}
      {error && !loading && (
        <div className="card p-4 mx-auto text-center" style={{ maxWidth: '500px' }}>
          <h2 className="text-danger">Error: {error}</h2>
          <h5 className="text-warning">❌ Try entering ID between 1-10</h5>
        </div>
      )}

      {/* Data show */}
      {userdata && !loading && !error && (
        <div className="card p-4 mx-auto" style={{ maxWidth: '650px' }}>
          <h2 className="text-success">✅ User Found!</h2>
          <hr/>
          <h3>🆔 Client ID: {userdata.id}</h3>
          <h3>👤 Client Name: {userdata.name}</h3>
          <h3>📧 Client Email: {userdata.email}</h3>
          <h3>📞 Phone: {userdata.phone}</h3>
          <h3>🌐 Website: {userdata.website}</h3>
          <h3>🏙️ City: {userdata.address?.city}</h3>
          <h3>🏢 Company: {userdata.company?.name}</h3>
        </div>
      )}
    </div>
  )  
}

export default App