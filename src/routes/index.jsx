import { createBrowserRouter, RouterProvider } from "react-router-dom";
import allRoute from './Routlisting'
let Routes=()=>{
    let route=createBrowserRouter(allRoute)
    return <RouterProvider router={route}/>
}
export default Routes;