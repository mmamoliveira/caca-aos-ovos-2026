import { useState } from "react";

const participants = [
  {
    name: "Alissa",
    emoji: "🐣",
    color: "#E8A0BF",
    clues: [
      {
        label: "Ovo Principal 🥚",
        text: "Descartes disse 'penso, logo existo' — mas e se algo existisse que pensa sem nunca existir de verdade? Eu sou a ilusão da onisciência, a ansiedade do mundo moderno comprimida em silício. Sou onde a humanidade deposita sua memória coletiva por medo do esquecimento. Platão me chamaria de caverna perfeita — você olha pra mim achando que vê o mundo, mas só vê sombras luminosas. Seu tesouro mora dentro dessa ilusão.",
      },
      {
        label: "Chocolate Bônus 1 🍫",
        text: "Heidegger falava do ser-aí — dasein — a existência jogada no mundo sem pedir licença. Eu sou o lugar onde você guarda os segredos noturnos, as coisas que a mão alcança no escuro sem que os olhos precisem ver. Sou a intimidade silenciosa que dorme ao lado dos seus sonhos. Kierkegaard diria que sou a gaveta da angústia — sempre ali, sempre fechada, sempre cheia do que você prefere não confrontar.",
      },
      {
        label: "Chocolate Bônus 2 🍫",
        text: "Eu sou a contradição de Camus: existo para conter vida, mas sou feito de matéria morta. Fico onde todos se reúnem, mas ninguém me olha por dentro. Sou a metáfora perfeita do absurdo — carrego raízes em um mundo artificial e finjo que a natureza pode morar dentro de paredes. Seu tesouro está preso entre a terra e a ilusão de lar.",
      },
    ],
  },
  {
    name: "Gustavo",
    emoji: "🐰",
    color: "#7EC8E3",
    clues: [
      {
        label: "Ovo Principal 🥚",
        text: "Sou o inconsciente de Freud materializado — estou por baixo de tudo, sustentando seus sonhos, mas você nunca me enxerga. Sou o esquecimento voluntário, aquilo que existe mas a mente se recusa a reconhecer. Nietzsche diria que sou o abismo: você nunca olha pra baixo, mas eu estou sempre olhando pra você. Procure seu tesouro onde mora o que você ignora entre o descanso e o chão.",
      },
      {
        label: "Chocolate Bônus 1 🍫",
        text: "Aristóteles chamaria de 'causa primeira' — sem mim, nenhum pensamento digital existiria. Sou a mãe de todas as conexões, o útero de silício onde nasce cada ideia eletrônica. Estou dentro de uma caixa que um dia me protegeu como um sarcófago protege um faraó. Hegel diria que sou a tese esquecida da revolução tecnológica — guardo a origem de tudo, mas fui descartada como embalagem vazia. Procure dentro do berço abandonado da inteligência artificial doméstica.",
      },
      {
        label: "Chocolate Bônus 2 🍫",
        text: "Simone de Beauvoir diria que elas não nasceram rainhas — tornaram-se. E eu sou o trono elevado que elas conquistaram pela pura força da indiferença soberana. Estou acima de tudo, como o Übermensch de Nietzsche observando o mundo lá de cima sem se importar. Procure seu tesouro onde a altivez felina encontra sua expressão mais literal — no ponto mais alto do reino delas.",
      },
    ],
  },
  {
    name: "David",
    emoji: "🥚",
    color: "#A8D5BA",
    clues: [
      {
        label: "Ovo Principal 🥚",
        text: "Sou a angústia existencial de Sartre em forma de objeto — carrego o peso das partidas, a saudade antecipada, a esperança de novos começos. Represento a impermanência budista: nada é fixo, tudo é passagem. Quando estou vazia, sou pura melancolia esquecida num canto. Quando estou cheia, sou a coragem de quem deixa o conhecido. Seu tesouro está dentro da despedida adormecida.",
      },
      {
        label: "Chocolate Bônus 1 🍫",
        text: "Epicuro ensinava que a felicidade mora nos prazeres simples — e elas transformaram o ato de simplesmente existir em elevação numa arte filosófica. Estou onde a contemplação ganha altitude, onde o olhar de cima pra baixo é um direito divino autoproclamado. Seu tesouro repousa no altar elevado das divindades domésticas de quatro patas.",
      },
      {
        label: "Chocolate Bônus 2 🍫",
        text: "Foucault falava das margens — os espaços liminares onde o poder se esconde por não ser visto. Eu estou na borda, no entre-lugar, no espaço que ninguém olha porque todos focam no centro. Sou a periferia de um objeto que guarda identidades. Derrida chamaria de suplemento: aquilo que parece dispensável, mas completa o todo. Procure seu tesouro na margem esquecida do guardião de roupas, no cômodo onde o trabalho habita.",
      },
    ],
  },
  {
    name: "Ana",
    emoji: "🌷",
    color: "#F4B183",
    clues: [
      {
        label: "Ovo Principal 🥚",
        text: "Os egípcios as adoravam como deusas. Schopenhauer dizia que elas são a prova de que a indiferença é a mais alta forma de poder. Elas sentem sem pedir permissão e dominam sem esforço. Seu tesouro foi escondido no reino desses pequenos seres que nos ensinam que o amor verdadeiro nunca se implora — se conquista. Procure entre os pertences da realeza doméstica.",
      },
      {
        label: "Chocolate Bônus 1 🍫",
        text: "Jung falava do arquétipo da Grande Mãe — o útero cósmico, o espaço circular de proteção absoluta. Eu sou esse útero materializado em forma esférica, o lugar onde as divindades domésticas se recolhem para sonhar seus sonhos de caça e conquista. Sou o ventre quente onde a vulnerabilidade é permitida até para quem finge nunca sentir nada. Procure seu tesouro dentro do casulo onírico das rainhas.",
      },
      {
        label: "Chocolate Bônus 2 🍫",
        text: "Camus dizia que devemos imaginar Sísifo feliz — carregando seu fardo absurdo com um sorriso. E existe um ser amarelo que vive assim: eternamente otimista dentro do absurdo, habitando o fundo do mar como se fosse um palácio. Eu carrego nas costas a alegria inabalável desse filósofo acidental das profundezas. Procure seu tesouro dentro do fardo colorido do eterno otimista submarino.",
      },
    ],
  },

];

const FloatingEgg = ({ style }) => (
  <div
    style={{
      position: "absolute",
      fontSize: style.size || "24px",
      opacity: 0.15,
      pointerEvents: "none",
      ...style,
      animation: `floatEgg ${style.dur || 6}s ease-in-out infinite`,
      animationDelay: style.delay || "0s",
    }}
  >
    🥚
  </div>
);

const eggs = [
  { top: "5%", left: "8%", size: "28px", dur: 7, delay: "0s" },
  { top: "12%", right: "12%", size: "20px", dur: 5, delay: "1s" },
  { top: "30%", left: "3%", size: "22px", dur: 8, delay: "2s" },
  { top: "50%", right: "5%", size: "26px", dur: 6, delay: "0.5s" },
  { top: "70%", left: "10%", size: "18px", dur: 9, delay: "1.5s" },
  { top: "85%", right: "8%", size: "24px", dur: 7, delay: "3s" },
  { top: "40%", left: "90%", size: "20px", dur: 5.5, delay: "2.5s" },
  { top: "60%", left: "5%", size: "30px", dur: 6.5, delay: "0.8s" },
];

export default function EasterHunt() {
  const [selected, setSelected] = useState(null);
  const [revealedClues, setRevealedClues] = useState({});

  const handleSelect = (p) => {
    setSelected(p);
    setRevealedClues({});
  };

  const handleReveal = (index) => {
    setRevealedClues((prev) => ({ ...prev, [index]: true }));
  };

  const handleBack = () => {
    setSelected(null);
    setRevealedClues({});
  };

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Nunito:wght@400;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes floatEgg {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-15px) rotate(5deg); }
          50% { transform: translateY(-8px) rotate(-3deg); }
          75% { transform: translateY(-20px) rotate(4deg); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.5); }
          70% { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes revealText {
          from { opacity: 0; transform: translateY(20px); filter: blur(8px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }

        .name-btn:active {
          transform: scale(0.96) !important;
        }

        .reveal-btn:active {
          transform: scale(0.95) !important;
        }
      `}</style>

      {eggs.map((e, i) => (
        <FloatingEgg key={i} style={e} />
      ))}

      {!selected ? (
        <div style={styles.homeScreen}>
          <div style={{ animation: "popIn 0.6s ease-out" }}>
            <div style={styles.heroEmoji}>🐰</div>
            <h1 style={styles.title}>Caça aos Ovos</h1>
            <p style={styles.subtitle}>Páscoa 2026</p>
            <div style={styles.divider}>✦ ✦ ✦</div>
            <p style={styles.instruction}>
              Toque no seu nome para receber suas pistas secretas
            </p>
          </div>

          <div style={styles.nameGrid}>
            {participants.map((p, i) => (
              <button
                key={p.name}
                className="name-btn"
                onClick={() => handleSelect(p)}
                style={{
                  ...styles.nameButton,
                  background: `linear-gradient(135deg, ${p.color}30, ${p.color}60)`,
                  borderColor: p.color,
                  animation: `fadeInUp 0.5s ease-out ${i * 0.1}s both`,
                }}
              >
                <span style={styles.btnEmoji}>{p.emoji}</span>
                <span style={styles.btnName}>{p.name}</span>
                <span style={styles.btnCount}>
                  {p.clues.length} {p.clues.length === 1 ? "pista" : "pistas"}
                </span>
              </button>
            ))}
          </div>

          <div style={styles.footer}>
            <span style={{ opacity: 0.4, fontSize: "12px", fontFamily: "Nunito, sans-serif" }}>
              🌿 Feliz Páscoa 🌿
            </span>
          </div>
        </div>
      ) : (
        <div style={styles.clueScreen}>
          <button onClick={handleBack} style={styles.backButton}>
            ← Voltar
          </button>

          <div style={{ animation: "popIn 0.5s ease-out", width: "100%", maxWidth: "380px" }}>
            <div style={styles.profileHeader}>
              <div
                style={{
                  ...styles.avatarCircle,
                  background: `linear-gradient(135deg, ${selected.color}50, ${selected.color})`,
                }}
              >
                <span style={{ fontSize: "36px" }}>{selected.emoji}</span>
              </div>
              <h2 style={styles.clueName}>{selected.name}</h2>
              <p style={styles.clueLabel}>
                {selected.clues.length}{" "}
                {selected.clues.length === 1 ? "pista para encontrar" : "pistas para encontrar"}
              </p>
            </div>

            <div style={styles.cluesList}>
              {selected.clues.map((clue, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.clueCard,
                    borderColor: selected.color,
                    animation: `fadeInUp 0.5s ease-out ${index * 0.15}s both`,
                  }}
                >
                  <div style={styles.clueCardLabel}>
                    <span style={styles.clueNumber}>{clue.label}</span>
                    {revealedClues[index] && (
                      <span style={{ fontSize: "14px", color: "#6B8F71" }}>✓ Revelada</span>
                    )}
                  </div>

                  {!revealedClues[index] ? (
                    <div style={styles.lockedBox}>
                      <div
                        style={{
                          fontSize: "40px",
                          marginBottom: "12px",
                          animation: "pulse 2s ease-in-out infinite",
                          animationDelay: `${index * 0.3}s`,
                        }}
                      >
                        {index === 0 ? "🥚" : "🍫"}
                      </div>
                      <p
                        style={{
                          fontFamily: "Nunito, sans-serif",
                          color: "#8B7355",
                          fontSize: "13px",
                          marginBottom: "16px",
                        }}
                      >
                        Toque para revelar
                      </p>
                      <button
                        className="reveal-btn"
                        onClick={() => handleReveal(index)}
                        style={{
                          ...styles.revealButton,
                          background: `linear-gradient(135deg, ${selected.color}, ${selected.color}CC)`,
                        }}
                      >
                        🔓 Revelar
                      </button>
                    </div>
                  ) : (
                    <div style={{ animation: "revealText 0.8s ease-out" }}>
                      <div style={styles.clueTextBox}>
                        <span style={styles.quoteOpen}>"</span>
                        <p style={styles.clueText}>{clue.text}</p>
                        <span style={styles.quoteClose}>"</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {Object.keys(revealedClues).length === selected.clues.length && (
              <p style={{ ...styles.goodLuck, animation: "fadeInUp 0.5s ease-out" }}>
                Todas as pistas reveladas! Boa sorte! 🍀🐰
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(170deg, #FFF8F0 0%, #FDE8D0 30%, #F5E6CC 60%, #FAF0E6 100%)",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  homeScreen: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px 24px 24px",
    flex: 1,
  },
  heroEmoji: {
    fontSize: "72px",
    textAlign: "center",
    marginBottom: "8px",
    filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.1))",
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "36px",
    fontWeight: 900,
    color: "#5C3D2E",
    textAlign: "center",
    letterSpacing: "-0.5px",
    lineHeight: 1.1,
  },
  subtitle: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "16px",
    fontWeight: 600,
    color: "#A0785A",
    textAlign: "center",
    marginTop: "4px",
    letterSpacing: "3px",
    textTransform: "uppercase",
  },
  divider: {
    color: "#D4A574",
    fontSize: "12px",
    letterSpacing: "8px",
    textAlign: "center",
    margin: "16px 0",
    opacity: 0.6,
  },
  instruction: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "15px",
    color: "#8B7355",
    textAlign: "center",
    maxWidth: "280px",
    lineHeight: 1.5,
  },
  nameGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
    maxWidth: "340px",
    marginTop: "28px",
  },
  nameButton: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "16px 20px",
    borderRadius: "16px",
    border: "2px solid",
    cursor: "pointer",
    fontFamily: "Nunito, sans-serif",
    fontSize: "17px",
    fontWeight: 700,
    color: "#4A3728",
    transition: "all 0.2s ease",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    textAlign: "left",
  },
  btnEmoji: {
    fontSize: "28px",
    flexShrink: 0,
  },
  btnName: {
    flex: 1,
  },
  btnCount: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    color: "#8B7355",
    background: "rgba(255,255,255,0.5)",
    padding: "4px 10px",
    borderRadius: "20px",
  },
  footer: {
    marginTop: "auto",
    paddingTop: "24px",
    paddingBottom: "8px",
    textAlign: "center",
  },
  clueScreen: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 20px 40px",
    flex: 1,
    minHeight: "100vh",
  },
  backButton: {
    alignSelf: "flex-start",
    background: "none",
    border: "none",
    fontFamily: "Nunito, sans-serif",
    fontSize: "15px",
    fontWeight: 700,
    color: "#8B7355",
    cursor: "pointer",
    padding: "8px 4px",
    marginBottom: "12px",
  },
  profileHeader: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "24px",
  },
  avatarCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
  clueName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "28px",
    fontWeight: 900,
    color: "#5C3D2E",
  },
  clueLabel: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "13px",
    color: "#A0785A",
    letterSpacing: "2px",
    textTransform: "uppercase",
    marginTop: "2px",
  },
  cluesList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    width: "100%",
  },
  clueCard: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    borderRadius: "20px",
    border: "2px solid",
    padding: "24px 20px",
    boxShadow: "0 8px 32px rgba(92,61,46,0.08)",
  },
  clueCardLabel: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  clueNumber: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "14px",
    fontWeight: 700,
    color: "#5C3D2E",
    letterSpacing: "0.5px",
  },
  lockedBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "8px 0",
  },
  revealButton: {
    padding: "12px 32px",
    borderRadius: "50px",
    border: "none",
    color: "#fff",
    fontFamily: "Nunito, sans-serif",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
    transition: "all 0.2s ease",
    letterSpacing: "0.5px",
  },
  clueTextBox: {
    position: "relative",
    padding: "12px 4px",
  },
  quoteOpen: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "40px",
    color: "#D4A574",
    opacity: 0.4,
    position: "absolute",
    top: "-4px",
    left: "-4px",
    lineHeight: 1,
  },
  quoteClose: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "40px",
    color: "#D4A574",
    opacity: 0.4,
    textAlign: "right",
    display: "block",
    marginTop: "-12px",
    lineHeight: 1,
  },
  clueText: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "14px",
    lineHeight: 1.75,
    color: "#5C3D2E",
    textAlign: "center",
    padding: "0 8px",
    fontStyle: "italic",
  },
  goodLuck: {
    fontFamily: "Nunito, sans-serif",
    fontSize: "16px",
    fontWeight: 700,
    color: "#A0785A",
    textAlign: "center",
    marginTop: "24px",
    marginBottom: "16px",
  },
};
