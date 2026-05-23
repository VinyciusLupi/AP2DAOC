Este projeto é uma aplicação web simple que lista nomes de Pokémons e permite que você pesquise por eles. Ele foi feito utilizando React para a interface, Vite como ferramenta de build rápida e Tailwind CSS para a estilização e design visual.

A aplicação faz uma requisição para uma API externa (PokeAPI), baixa uma lista de Pokémons e os exibe na tela em formato de pequenos cards. Se você digitar algo na barra de pesquisa, a lista de Pokémons será filtrada instantaneamente.

Nesse projeto pra eu usar mais do que aprendemos e fizemos na aula eu criei a searchbar como um componente separado(SearchBar.jsx), desse jeito fiz mais do que pedia no trabalho e tambem fazer desse jeito faz com que caso queira futuramente eu posso reutilizar essa searchbar em outros locais.

Eu uso um custom hook para chamar a api e retornar o nome dos pokemons(usePoke.jsx), esse hook tambem retorna se os pokemons estao carregando ou se deu algum erro ao buscar os pokemons. para pegar os pokemons eu usei o fetch.

A parte visual foi feita no arquivo PokeCards.jsx, la eu basicamente monto a interface e mostro os pokemons na tela em formato de cards. Usei o tailwind para estilização. Para pegar as informações dos pokemons eu importei o hook que eu criei em usePoke.jsx, como tambem importei o SearchBar.jsx para poder usar a searchbar.

para instar o necessario para esse projeto primeiro na area de trabalho abri o terminal e executei o comando npm create vite@latest e escolhi o React como framework e de variante o javascript e instalei as dependencias com npm install. E para instalar o tailwind abri o terminal do projeto pelo VS code com o comando npm install tailwindcss @tailwindcss/vite e depois no arquivo vite.config.js adicionei o plugin do tailwind. E no arquivo index.css importei o tailwind. E por fim executei o comando npm run dev para iniciar o projeto.
