import { BrowserRouter, Route, Routes } from "react-router-dom"
import "react-toastify/dist/ReactToastify.css"

import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import { AuthProvider } from "./contexts/AuthContext"
import Cadastro from "./pages/cadastro/Cadastro"
import Home from "./pages/home/Home"
import Login from "./pages/login/Login"
import ListarCategorias from "./components/categorias/listarcategorias/ListarCategorias"
import FormCategoria from "./components/categorias/formcategoria/FormCategoria"
import DeletarCategoria from "./components/categorias/deletarcategorias/DeletarCategoria"

function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Navbar />

				<div className="flex flex-col min-h-[70vh] bg-slate-200">
					<Routes>
						<Route path="/" element={<Login />} />
						<Route path="/cadastro" element={<Cadastro />} />
						<Route path="/home" element={<Home />} />
						<Route path="/categorias" element={<ListarCategorias />} />
						<Route path="/cadastrarcategoria" element={<FormCategoria />} />
						<Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
						<Route path="/editarcategoria/:id" element={<FormCategoria />} />
					</Routes>
				</div>

				<Footer />
			</BrowserRouter>
		</AuthProvider>
	)
}

export default App
