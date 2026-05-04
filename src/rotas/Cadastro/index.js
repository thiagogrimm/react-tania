import React, { Component } from 'react';
import { Link } from "react-router-dom";
import firebase from "../../Firebase";

class Cadastro extends Component {
    constructor(props) {
        super(props);

        this.state = {
            nome: "",
            sobrenome: "",
            datanasc: "",
            email: "",
            senha: ""
        }
        this.gravar = this.gravar.bind(this);

        }
    
    async gravar(){
        // firebase.firestore().collection("usuario").add({
        //     nome: this.state.nome,
        //     sobrenome: this.state.sobrenome,
        //     dataNascimento: this.state.datanasc,
        //     email: this.state.email,
        //     senha: this.state.senha.state
        
        // });
    
        // await firebase.firestore().collection("usuario").doc("1").set({
        //     nome: this.state.nome,
        //     sobrenome: this.state.sobrenome,
        //     dataNascimento: this.state.datanasc,
        //     email: this.state.email,
        //     senha: this.state.senha.state
        // });
    }

    render() {
        return (
                <div>
                    <h1>Página de Cadastro</h1>
                    <input type ='text' placeholder='Nome' name='nome' required onChange={(e) => this.setState({nome: e.target.value})}/> 
                    <br></br>
                    <input type ='text' placeholder='Sobrenome' name='sobrenome' required onChange={(e) => this.setState({sobrenome: e.target.value})}/>
                    <br></br>
                    <input type ='date' placeholder='Data de Nascimento' name='datanasc' required onChange={(e) => this.setState({datanasc: e.target.value})}/>
                    <br></br>
                    <input type ='text' placeholder='Email' name='email' required onChange={(e) => this.setState({email: e.target.value})}/>
                    <br></br>
                    <input type ='password' placeholder='Senha' name='senha' required onChange={(e) => this.setState({senha: e.target.value})}/>
                    <br></br>   
                     <button onClick={this.gravar}>Gravar</button>
                     <Link to="/"><button>Voltar para Home</button></Link>/
                </div>
    )           
    }
}

export default Cadastro;