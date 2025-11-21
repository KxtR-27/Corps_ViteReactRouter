import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import "./App.css"
import Header from "./components/nav/Header"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<Header />}>
			<Route index element={<Home />} />
			<Route path="login" element={<Login />} />
			<Route path="register" element={<Register />} />
		</Route>
	)
)

const App = () => {
  	return (
    	<div className="app">
			<RouterProvider router={router} />
    	</div>
	)
}

export default App
