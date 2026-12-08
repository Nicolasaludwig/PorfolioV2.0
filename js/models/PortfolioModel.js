export class PortfolioModel {
  constructor() {
    this.data = {
      nameLines: [
        { text: "NICOLAS", size: "lg" },
        { text: "ARQUEROS", size: "md" },
        { text: "LUDWIG", size: "lg" }
      ],
      fullName: "Nicolas Arqueros Ludwig",
      pillsRow1: ["Tecnologia", "Design", "Social Media"],
      pillsRow2: ["Dança", "Música"],
      panels: [
        { id: "inicio", label: "Início" },
        { id: "sobre", label: "Sobre" },
        { id: "stack", label: "Stack" },
        { id: "projetos", label: "Projetos" },
        { id: "contato", label: "Contato" }
      ],
      about: {
        eyebrow: "01 / apresentação",
        title: "Sobre mim",
        bio: "Estudante do Ensino Médio integrado ao curso Técnico em Informática pelo Senac, em Porto Alegre. Combino programação, design visual, produção musical e dança urbana para criar projetos autorais com identidade própria.",
        highlights: [
          {
            label: "Formação",
            title: "Técnico em Informática — Senac",
            desc: "Desenvolvimento web, lógica de programação, bancos de dados e arquitetura de aplicações."
          },
          {
            label: "Criatividade & Som",
            title: "Curso Intensivo de Produção Musical",
            desc: "Arranjos MIDI, composição autoral e direção criativa voltada para mídias digitais."
          },
          {
            label: "Idiomas",
            title: "Inglês Avançado · Espanhol · Alemão",
            desc: "Comunicação fluida em inglês e base sólida em espanhol e alemão."
          }
        ]
      },
      stack: {
        eyebrow: "02 / ferramentas",
        title: "Ferramentas & Stack",
        categories: [
          {
            title: "Desenvolvimento",
            items: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQL", "MySQL", "Git"]
          },
          {
            title: "Design & Vídeo",
            items: ["Figma", "Canva", "CapCut", "After Effects"]
          },
          {
            title: "Áudio & Movimento",
            items: ["Ableton Live", "FL Studio", "Produção MIDI", "Street & K-Pop Dance"]
          }
        ]
      },
      projects: {
        eyebrow: "03 / vitrine",
        title: "Projetos",
        badge: "Em construção",
        heading: "Em breve",
        description: "Novos projetos de tecnologia, design e criação digital estão sendo finalizados e organizados para estrear aqui."
      },
      contact: {
        email: "pronicolasarqueros@gmail.com",
        location: "Porto Alegre, Rio Grande do Sul",
        qrCaption: "confira mais!"
      }
    };

    this.state = {
      activePanelIndex: 0,
      currentX: 0,
      targetX: 0,
      maxScroll: 0,
      progress: 0,
      copiedEmail: false
    };

    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state, this.data);
    }
  }

  setMaxScroll(maxScroll) {
    this.state.maxScroll = Math.max(0, maxScroll);
    this.state.targetX = this.clamp(this.state.targetX, 0, this.state.maxScroll);
    this.state.currentX = this.clamp(this.state.currentX, 0, this.state.maxScroll);
  }

  setTargetX(nextX) {
    this.state.targetX = this.clamp(nextX, 0, this.state.maxScroll);
  }

  updateCurrentX(nextX, viewportWidth) {
    this.state.currentX = nextX;
    this.state.progress = this.state.maxScroll > 0
      ? (this.state.currentX / this.state.maxScroll) * 100
      : 0;

    const index = viewportWidth > 0
      ? Math.round(this.state.currentX / viewportWidth)
      : 0;

    this.state.activePanelIndex = this.clamp(index, 0, this.data.panels.length - 1);
    this.notify();
  }

  setCopiedEmail(status) {
    this.state.copiedEmail = status;
    this.notify();
  }

  clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }
}
