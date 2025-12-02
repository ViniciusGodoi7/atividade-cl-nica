const consultas = [
  ["Ana Costa", "Dra. Camila", "Cardiologia", "25/09/2024", "14:00", "Agendada"],
  ["Jose Silva", "Dr. Rodrigo", "Clinico Geral", "26/09/2024", "09:30", "Finalizada"],
  ["Maria Lima", "Dra. Camila", "Cardiologia", "27/09/2024", "10:15", "Em andamento"],
  ["Carlos Pereira", "Dr. Rodrigo", "Clinico Geral", "28/092024", "15:00", "Agendada"],
   ["Julia Souza", "Dr. Bruno", "Ortopedia", "29/092024", "13:45", "Agendada"]
];

function mostrarConsultas(filtro = "") {
  const tabela = document.getElementById("tabela");

  while (tabela.rows.length > 1) {
    tabela.deleteRow(1);
  }

  consultas.forEach(c => {
    const [paciente, medico, esp, data, hora, status] = c;

    if (filtro && !esp.toLowerCase().includes(filtro.toLowerCase())) return;

    const linha = tabela.insertRow();
    linha.insertCell(0).textContent = paciente;
    linha.insertCell(1).textContent = medico;
    linha.insertCell(2).textContent = esp;
    linha.insertCell(3).textContent = data;
    linha.insertCell(4).textContent = hora;
    linha.insertCell(5).textContent = status;
  });
}

function buscarConsulta() {
  const filtro = document.getElementById("campoBusca").value;
  mostrarConsultas(filtro);
}

mostrarConsultas();
