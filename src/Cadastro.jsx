import React from "react";
import { Link } from "react-router-dom";
import facebook from "./assets/face.png";
import google from "./assets/google.png";
import apple from "./assets/apple.png";

function Cadastro() {
  return (
    <main className="card" role="main" aria-labelledby="titulo-cadastro">
      <h1 id="titulo-cadastro" className="titulo">
        Criar conta
      </h1>

      <section>
        <label className="rotulo" htmlFor="cad-nome">
          Nome completo
        </label>
        <input
          className="campo"
          id="cad-nome"
          name="nome"
          type="text"
          autoComplete="name"
        />
      </section>

      <section>
        <label className="rotulo" htmlFor="cad-email">
          E-mail
        </label>
        <input
          className="campo"
          id="cad-email"
          name="email"
          type="email"
          autoComplete="email"
        />
      </section>

      <section>
        <label className="rotulo" htmlFor="cad-cpf">
          CPF
        </label>
        <input
          className="campo"
          id="cad-cpf"
          name="cpf"
          type="text"
          inputMode="numeric"
        />
      </section>

      <div className="linha-usuario-senha">
        <section className="col-metade">
          <label className="rotulo" htmlFor="cad-usuario">
            Usuário
          </label>
          <input
            className="campo"
            id="cad-usuario"
            name="usuario"
            type="text"
            autoComplete="username"
          />
        </section>

        <section className="col-metade">
          <label className="rotulo" htmlFor="cad-senha">
            Senha
          </label>
          <input
            className="campo"
            id="cad-senha"
            name="senha"
            type="password"
            autoComplete="new-password"
          />
        </section>
      </div>

      <button className="botao-principal" type="button">
        Cadastrar
      </button>

      <p className="subtitulo-social">Ou cadastre-se com</p>

      <div className="social-box">
        <button
          className="social-btn"
          type="button"
          aria-label="Cadastrar com Facebook"
        >
          <img className="social-ico" src={facebook} alt="Facebook" />
        </button>

        <button
          className="social-btn"
          type="button"
          aria-label="Cadastrar com Google"
        >
          <img className="social-ico" src={google} alt="Google" />
        </button>

        <button
          className="social-btn"
          type="button"
          aria-label="Cadastrar com Apple"
        >
          <img className="social-ico" src={apple} alt="Apple" />
        </button>
      </div>

      <p className="ja-tem-conta">
        Já tem conta?
        <Link className="link-inline" to="/">
          Fazer login
        </Link>
      </p>
    </main>
  );
}

export default Cadastro;
