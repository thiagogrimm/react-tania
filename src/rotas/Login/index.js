import React, {Component} from 'react';
import { Link } from "react-router-dom";
import "../../index.css";
import firebase from '../../Firebase';

class Login extends Component {
    constructor(props) {
        super(props);
        this.state = {
            status: "",
            email: "",
            password: ""
        }

        this.acessar = this.acessar.bind(this);
    }
  

    async acessar() {
        await firebase.auth().signInWithEmailAndPassword(this.state.email, this.state.password).then(() => {
            window.location.href = "/Principal";

    })

    .catch((error) => {
        var error = "Usuário ou senha inválidos";
        this.setState({status: error}); 
    })    
    }

        render() {
            return (
        <div>
            <h1>Página de Login</h1>
            <form> 
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" required onChange={(e) => this.setState({email:e.target.value})}/>
                <label htmlFor="password">Senha:</label>
                <input type="password" id="password" required onChange={(e) => this.setState({password:e.target.value})}/>
                <button type="submit" onClick={this.acessar}>Entrar</button>
                <p>{this.state.status}</p>
            </form>
            <p>Não tem uma conta? <Link to="/Cadastro">Cadastre-se aqui</Link></p>
        </div>
    )
        }
}


export default Login;