window.EG = [
  { id: "catan", n: "Catan", sub: "Negociação e construção de rotas", min: 3, max: 4, dur: 90, cx: 2.3, col: "#C8553D", cover: () => coverIsland() },
  { id: "dixit", n: "Dixit", sub: "Imaginação e narrativa", min: 3, max: 6, dur: 30, cx: 1.2, col: "#7B4B8A", cover: () => coverMoon() },
  { id: "carcassonne", n: "Carcassonne", sub: "Montar o mapa peça por peça", min: 2, max: 5, dur: 45, cx: 1.9, col: "#4F7A38", cover: () => coverTiles() },
  { id: "uno", n: "UNO", sub: "Descarte rápido de cartas", min: 2, max: 10, dur: 20, cx: 1.1, col: "#B9302C", cover: () => coverCards() },
  { id: "azul", n: "Azul", sub: "Escolha de peças e padrões", min: 2, max: 4, dur: 45, cx: 1.8, col: "#1E3A8A", cover: () => coverAbstract(11, ["#1E3A8A", "#F59E0B", "#38BDF8", "#E5E7EB"]) },
  { id: "jenga", n: "Jenga", sub: "Torre de blocos de madeira", min: 2, max: 8, dur: 15, cx: 1.0, col: "#8B5E34", cover: () => coverAbstract(23, ["#8B5E34", "#D9A15B", "#B97C3F", "#F2D49B"]) },
  { id: "codigo", n: "Código Secreto", sub: "Times, pistas e palavras", min: 4, max: 8, dur: 15, cx: 1.3, col: "#12343B", cover: () => coverAbstract(5, ["#12343B", "#46B7B1", "#F4F1DE", "#E07A5F"]) },
  { id: "munchkin", n: "Munchkin", sub: "Cartas, humor e traições", min: 3, max: 6, dur: 60, cx: 1.8, col: "#3B1F4A", cover: () => coverAbstract(31, ["#3B1F4A", "#E5706A", "#F2C14E", "#5AC8A8"]) },
  { id: "terraforming", n: "Terraforming Mars", sub: "Construir um império em Marte", min: 1, max: 5, dur: 120, cx: 3.2, col: "#8C3B2B", cover: () => coverAbstract(41, ["#3A1A12", "#D9653B", "#F2A65A", "#8C3B2B"]) },
];
