/* NexIA Core — simulador da landing (sem backend) */
(function () {
  "use strict";
  const cases = {
    rogue: {
      question: "“Tem um roteador pirata na rede. Onde ele está?”",
      step1: "ARP + DHCP/LLDP + tabela MAC do switch.",
      step2: "MAC candidato, VLAN, porta física e confiança.",
      evidence: [
        ["MAC", "aa:bb:cc:dd:ee:01", "ARP", "14:32:08", "98%"],
        ["Porta", "Gi1/0/24", "SNMP", "14:32:09", "96%"],
        ["Rede", "10.20.30.0/24", "LLDP", "14:32:10", "91%"],
      ],
      action: "Isolar a porta Gi1/0/24 com shutdown controlado.",
    },
    slow: {
      question: "“A internet está lenta, mas só para uma VLAN.”",
      step1: "Gateway, DNS, TCP, perda e latência por segmento.",
      step2: "Rota + fluxos + Wi-Fi + comparação com o histórico.",
      evidence: [
        ["Gateway", "10.20.30.1", "ICMP", "14:42:02", "OK"],
        ["DNS", "2,4 s", "consulta", "14:42:04", "87%"],
        ["Perda", "18% VLAN 30", "SLA", "14:42:07", "94%"],
      ],
      action: "Priorizar o DNS interno e testar o resolvedor secundário.",
    },
    dns: {
      question: "“O DNS caiu e o SLA do provedor disparou.”",
      step1: "SLA do alvo + consulta DNS + logs do app.",
      step2: "Comparação de resolvedores e horário da queda.",
      evidence: [
        ["SLA", "down há 4 min", "monitor", "14:52:10", "99%"],
        ["DNS", "timeout 3/3", "consulta", "14:52:12", "96%"],
        ["Log", "api.dns 14:52", "logs", "14:52:13", "91%"],
      ],
      action: "Acionar o ticket com evidências e testar DNS alternativo.",
    },
  };

  const q = document.getElementById("nxCaseQuestion");
  const s1 = document.getElementById("nxCaseStep1");
  const s2 = document.getElementById("nxCaseStep2");
  const ev = document.getElementById("nxCaseEvidence");
  const action = document.getElementById("nxCaseAction");
  const status = document.getElementById("nxApproveStatus");
  const approve = document.getElementById("nxApprove");
  if (!q || !ev) return;

  const render = (key) => {
    const item = cases[key] || cases.rogue;
    q.textContent = item.question;
    s1.textContent = item.step1;
    s2.textContent = item.step2;
    action.textContent = item.action;
    ev.innerHTML = item.evidence.map(([label, value, source, time, confidence]) =>
      `<p><b>${label}</b> ${value} <span>${source}</span> <span>${time}</span> <b class="nx-ok">${confidence}</b></p>`
    ).join("");
    if (status) status.textContent = "Ação de escrita exige aprovação humana, auditoria e rollback.";
    if (approve) {
      approve.disabled = false;
      approve.textContent = "Aprovar dry-run";
    }
    document.querySelectorAll("[data-agent-case]").forEach((button) => {
      const active = button.dataset.agentCase === key;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
  };

  document.querySelectorAll("[data-agent-case]").forEach((button) => {
    button.addEventListener("click", () => render(button.dataset.agentCase));
  });
  approve?.addEventListener("click", () => {
    approve.disabled = true;
    approve.textContent = "Dry-run aprovado";
    if (status) status.textContent = "Demonstração: aprovação registrada. No app real, a execução teria auditoria e rollback.";
  });
  render("rogue");
})();
