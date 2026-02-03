import { BrowserRouter,Routes,Route, Navigate } from "react-router-dom"
import GetUsers from "./pages/GetUsers"
import ErrorPage from "./pages/ErrorPage"
import AddUsers from "./pages/AddUsers"
import EditUsers from "./pages/EditUsers"
import Pagination from "./Pagination"
import Weather from "./Weather"
const App=()=>{
  return(
    <div>
      {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={<GetUsers/>}/>
        <Route path="/add" element={<AddUsers/>}/>
        <Route path="/edit/:id" element={<EditUsers/>}/>
        <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
        <Route path="/pagenotfound" element={<ErrorPage/>}/>
      </Routes>
      </BrowserRouter> */}
      {/* <Pagination/> */}
      <Weather/>
    </div>
  )
}
export default App