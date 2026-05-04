import { BrowserRouter, Router, Routes, Route } from 'react-router-dom';
import Principal from './rotas/Principal';
import Login from './rotas/Login';
import Cadastro from './rotas/Cadastro';
import Sobre from './rotas/Sobre';

const Rotas = () => {
    return (
    <BrowserRouter>
       <Routes>
        <Route exact={true} path="/Principal" component={Principal} />
        <Route exact={true} path="/Login" component={Login} />
        <Route exact={true} path="/Cadastro" component={Cadastro} />
        <Route exact={true} path="/Sobre" component={Sobre} />
       </Routes>
    </BrowserRouter>
    
    );
}

export default Rotas;

        
