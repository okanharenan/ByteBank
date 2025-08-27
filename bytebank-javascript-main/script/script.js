import SelecionaCotacao from "./imprimeDolar.js";

const graficoDolar = document.getElementById("graficoDolar")
const graficoIene = document.getElementById("graficoIene");

function geraHorario(){
  const data = new Date();
  let horario = data.getHours() + ":" + data.getMinutes()+ ":" + data.getSeconds();
  console.log(horario);
  return horario;
}

function adicionaDados(grafico, legenda, dados){
  grafico.data.labels.push(legenda);
  grafico.data.datasets.forEach((dataset) =>{
    dataset.data.push(dados);
  })
  grafico.update();
}

function inicializaMoeda(nome, workerPath, graficoElementoId, label){
  const graficoElemento = document.getElementById(graficoElementoId);

  const grafico = new Chart(graficoElemento, {
    type: "line",
    data: {
      labels: [],
      datasets: [{
        label: label,
        data: [],
        borderWidth: 1
      }]
    }
  });

  const worker = new Worker(workerPath);
  worker.postMessage(nome);

  worker.addEventListener("message", event =>{
    let tempo = geraHorario();
    let valor = parseFloat(event.data.ask);
    SelecionaCotacao(nome, valor);
    adicionaDados(grafico, tempo, valor);
  });
}

inicializaMoeda("dolar", "./script/workers/workerDolar.js", "graficoDolar", "Dólar");
inicializaMoeda("iene", "./script/workers/workerIene.js", "graficoIene", "Iene");
