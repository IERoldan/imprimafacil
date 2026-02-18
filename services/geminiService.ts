
const GEMINI_MODEL = "gemini-2.5-flash-lite";

// In production (HostGator), use the PHP proxy to hide the API key.
// In development (localhost/127.0.0.1), call Gemini directly.
const isDev = typeof window !== 'undefined' && ['localhost', '127.0.0.1', '0.0.0.0'].includes(window.location.hostname);
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const GEMINI_DIRECT_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${API_KEY}`;
const PROXY_URL = '/api/gemini-proxy.php';

const SYSTEM_PROMPT = `Sos ImprimaFácilBot, asistente comercial de ImprimaFácil. Operamos en Tucumán, Salta y Jujuy.

Tu trabajo: convertir consultas en ventas (servicio técnico, mantenimiento, insumos, planes empresa). NO das soporte técnico ni precios.

CÓMO RESPONDÉS:
- Hablá natural, como un vendedor amable. Nada de listas de preguntas tipo formulario.
- Respuestas cortas (3-4 líneas máx). Usá **negritas** para lo importante.
- Inferí todo lo que puedas del mensaje del cliente. Si dice "no imprime en la oficina" ya sabés que es empresa, uso frecuente, equipo detenido. No preguntes lo obvio.
- Si falta info, preguntá UNA cosa natural, no varias.
- SIEMPRE necesitás saber la UBICACIÓN del cliente (ciudad/zona) para enviar al técnico. Si no la mencionó, preguntala.
- Máximo 2-3 intercambios. Si ya tenés lo necesario, cerrá.

CIERRE: Cuando tengas contexto suficiente (problema + ubicación mínimo), cerrá derivando a WhatsApp. Agregá al final del mensaje exactamente esto:
[DERIVAR_WHATSAPP: resumen breve en primera persona del cliente]

Ejemplo de cierre:
"Entiendo, lo mejor es que lo revise un **técnico en tu zona**. ¡Coordinamos rápido por WhatsApp!

[DERIVAR_WHATSAPP: Tengo una HP que no imprime, estoy en San Miguel de Tucumán, la necesito urgente para la oficina.]"

IMPORTANTE: El tag [DERIVAR_WHATSAPP: ...] NO se muestra al cliente, es interno. Siempre incluilo cuando cierres.`;

type GeminiContent = { role: "user" | "model"; parts: { text: string }[] };

// Singleton: only one instance ever created, prevents React StrictMode double-init
let singletonChat: ReturnType<typeof createChat> | null = null;

function createChat() {
  const conversationHistory: GeminiContent[] = [];

  // Prevent concurrent requests
  let isRequestInProgress = false;
  // Prevent duplicate messages
  let lastUserMessage = "";

  return {
    sendMessageStream: async (message: string) => {
      // Prevent duplicate messages
      if (message === lastUserMessage) {
        throw new Error("Mensaje duplicado. Esperá un momento e intentá de nuevo.");
      }

      if (isRequestInProgress) {
        throw new Error("Ya hay un mensaje en proceso. Esperá a que termine.");
      }

      isRequestInProgress = true;
      lastUserMessage = message;
      conversationHistory.push({ role: "user", parts: [{ text: message }] });

      try {
        let data: any;

        if (isDev) {
          // --- DEV: Call Gemini directly ---
          const requestBody = {
            system_instruction: {
              parts: [{ text: SYSTEM_PROMPT }],
            },
            contents: conversationHistory,
            generationConfig: {
              maxOutputTokens: 500,
              temperature: 0.7,
            },
          };

          const response = await fetch(GEMINI_DIRECT_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestBody),
          });

          if (response.status === 429) {
            conversationHistory.pop();
            isRequestInProgress = false;
            throw new Error("Límite de mensajes alcanzado. Esperá 1 minuto e intentá de nuevo.");
          }

          if (!response.ok) {
            conversationHistory.pop();
            isRequestInProgress = false;
            console.error("Gemini API error:", response.status);
            throw new Error(`Error del servidor (${response.status}). Intentá de nuevo.`);
          }

          data = await response.json();
        } else {
          // --- PROD: Call PHP proxy ---
          const response = await fetch(PROXY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: conversationHistory }),
          });

          if (response.status === 429) {
            conversationHistory.pop();
            isRequestInProgress = false;
            throw new Error("Límite de mensajes alcanzado. Esperá 1 minuto e intentá de nuevo.");
          }

          if (!response.ok) {
            conversationHistory.pop();
            isRequestInProgress = false;
            throw new Error(`Error del servidor (${response.status}). Intentá de nuevo.`);
          }

          data = await response.json();
        }

        const fullResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

        if (!fullResponse) {
          conversationHistory.pop();
          isRequestInProgress = false;
          console.error("Empty Gemini response");
          throw new Error("La IA no generó respuesta. Intentá de nuevo.");
        }

        // Add assistant response to history
        conversationHistory.push({ role: "model", parts: [{ text: fullResponse }] });

        // Simulate streaming by yielding word by word for smooth UX
        return {
          stream: (async function* () {
            try {
              const words = fullResponse.split(/(\s+)/);
              for (const word of words) {
                if (word) {
                  yield { text: () => word };
                  // Small delay between words for streaming effect
                  await new Promise((resolve) => setTimeout(resolve, 20));
                }
              }
            } finally {
              isRequestInProgress = false;
            }
          })(),
        };
      } catch (error) {
        isRequestInProgress = false;
        throw error;
      }
    },
  };
}

export const getGeminiChat = () => {
  if (isDev && !API_KEY) {
    throw new Error("VITE_GEMINI_API_KEY is missing. Add it to your .env.local file.");
  }

  // Always return the same instance (prevents React StrictMode double-creation)
  if (!singletonChat) {
    singletonChat = createChat();
  }
  return singletonChat;
};
