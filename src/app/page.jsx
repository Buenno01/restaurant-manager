export default function Page() {
  return (
    <>
      <div
        style={{
          maxWidth: "600px",
          marginInline: "auto",
          marginBlock: "60px",
        }}
      >
        <h1 style={{ textAlign: "center" }}>🚧🏗️ EM CONSTRUÇÃO 🏗️🚧</h1>
        <p>
          Esse app será responsável por gerenciar recursos de um restaurante.
          Criando produtos categorizados como bebidas, pratos principais,
          entradas e etc além de lidar com o roteamento dos pedidos para a àrea
          adequada, como cozinha ou bar.
        </p>
        <h2>TODO:</h2>
        <ul>
          <li>{"[ ] Autenticação e usuários"}</li>
          <li>{"[ ] Gerenciamento de produtos"}</li>
          <li>{"[ ] Gerenciamento de pedidos"}</li>
        </ul>
      </div>
    </>
  );
}
