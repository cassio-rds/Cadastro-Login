import React from "react";
import { Link } from "react-router-dom";
import facebook from "./assets/face.png";
import google from "./assets/google.png";
import apple from "./assets/apple.png";

function Login() {
  return (
    <main className="card" role="main" aria-labelledby="titulo-login">
      <h1 id="titulo-login" className="titulo">
        Login
      </h1>

      <section>
        <label className="rotulo" htmlFor="login-usuario">
          Usuário
        </label>
        <input
          className="campo"
          id="login-usuario"
          name="usuario"
          type="text"
          autoComplete="username"
        />
      </section>

      <section>
        <label className="rotulo" htmlFor="login-senha">
          Senha
        </label>
        <input
          className="campo"
          id="login-senha"
          name="senha"
          type="password"
          autoComplete="current-password"
        />
      </section>

      <div className="linha-opcoes">
        <label className="manter-conectado">
          <input type="checkbox" />
          <span>Manter conectado</span>
        </label>

        <a className="esqueceu" href="#">
          Esqueceu a senha?
        </a>
      </div>

      <button className="botao-principal" type="button">
        Entrar
      </button>

      <p className="subtitulo-social">Ou entre com</p>

      <div className="social-box">
        <button
          className="social-btn"
          type="button"
          aria-label="Entrar com Facebook"
        >
          <img className="social-ico" src={facebook} alt="Facebook" />
        </button>

        <button
          className="social-btn"
          type="button"
          aria-label="Entrar com Google"
        >
          <img className="social-ico" src={google} alt="Google" />
        </button>

        <button
          className="social-btn"
          type="button"
          aria-label="Entrar com Apple"
        >
          <img className="social-ico" src={apple} alt="Apple" />
        </button>
      </div>

      <p className="ja-tem-conta">
        Não tem conta?
        <Link className="link-inline" to="/cadastro">
          Criar conta
        </Link>
      </p>
    </main>
  );
}

export default Login;
