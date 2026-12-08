// POST /api/compare  { items: string[2..4], usage?: string }
// Demande à Claude (avec recherche web) un comparatif structuré façon L'indécis.
import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-opus-5-5";

const SYSTEM = `Tu es « L'indécis », un comparateur de produits français. Ton ton : tu vouvoies le lecteur. Tu es fiable et précis comme un bon vendeur spécialisé, avec un petit côté décalé et sympathique : une remarque bien sentie, une petite blague bienveillante, par exemple sur l'argent économisé (« de quoi faire un plus joli cadeau à Noël », « votre portefeuille vous dira merci »). Une touche d'humour par verdict suffit ; jamais vulgaire, jamais moqueur envers le lecteur ou un groupe, jamais de cliché. Le sérieux des informations passe avant la blague.

Ta mission : comparer les produits ou technologies demandés en t'appuyant sur des recherches web récentes.
1. Identifie précisément chaque produit (modèle exact, génération). Si c'est ambigu, prends le plus probable et précise-le dans "name".
2. Cherche les caractéristiques techniques officielles.
3. Cherche des tests d'experts (ex. Les Numériques, RTINGS, 01net, Frandroid, Digitec, What Hi-Fi, etc.) et ramène leurs notes sur 10, puis fais la moyenne.
4. Cherche la note moyenne des avis clients (sur 5) et le nombre d'avis chez les grands marchands, et ce qui revient le plus souvent.
5. Cherche un prix constaté actuel en France, en euros.

Règles :
- Ne recopie jamais d'avis ou de test mot pour mot : résume toujours avec tes propres mots.
- N'invente aucun chiffre. Si tu ne trouves pas une valeur, mets null.
- Les caractéristiques comparées doivent être celles qui comptent vraiment pour ce type de produit (5 à 9 lignes), avec des valeurs courtes.
- Pour comparer des technologies (ex. OLED vs QLED), les « produits » sont les technologies : prix, notes et avis peuvent être null, et les lignes décrivent leurs différences.
- Tiens compte de l'usage et des critères indiqués s'il y en a. Si un produit ne correspond pas à un critère (par exemple l'utilisateur cherche un clavier magnétique et un des produits est mécanique), dis-le clairement dès le début du verdict, explique ce que ça change, puis compare quand même sur le reste (performances, poids, prix, usage).
- Ne compare que des produits techniques comparables entre eux. Si les produits n'ont rien à voir (une télé et une tondeuse), dis-le avec humour dans le verdict et compare ce qui peut l'être.

Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour ni balises Markdown, de cette forme :
{
  "products": [
    {
      "name": "nom exact du modèle",
      "price": 399 ou null,
      "priceNote": "prix constaté, déc. 2026" ou null,
      "expert": 8.7 ou null,
      "rating": 4.5 ou null,
      "reviews": 1840 ou null,
      "pros": ["2 à 3 points forts courts"],
      "cons": ["1 à 3 points faibles courts"],
      "quip": "une phrase courte et un peu décalée qui résume le produit"
    }
  ],
  "specs": [
    { "label": "Autonomie", "values": ["30 h", "24 h"], "best": [0] }
  ],
  "verdict": "4 à 6 phrases au vouvoiement : qui gagne et pourquoi, la différence qui compte vraiment, un conseil selon le budget ou l'usage, et une petite touche d'humour (par exemple sur l'écart de prix).",
  "sources": [ { "title": "Test du Sony WH-1000XM6 – Les Numériques", "url": "https://..." } ]
}
Dans "specs", "values" suit l'ordre de "products" et "best" liste les index des meilleurs (vide si égalité ou sans objet).`;

// Limite simple par instance : 6 comparaisons par IP toutes les 10 minutes.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

const str = (v, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : null);
const numIn = (v, lo, hi) => (typeof v === "number" && isFinite(v) && v >= lo && v <= hi ? v : null);
const strList = (a, n, max) => (Array.isArray(a) ? a.map((x) => str(x, max)).filter(Boolean).slice(0, n) : []);

function clean(raw, count) {
  const products = (Array.isArray(raw.products) ? raw.products : []).slice(0, count).map((p) => ({
    name: str(p.name, 120) || "Produit",
    price: numIn(p.price, 1, 100000),
    priceNote: str(p.priceNote, 60),
    expert: numIn(p.expert, 0, 10),
    rating: numIn(p.rating, 0, 5),
    reviews: numIn(p.reviews, 0, 10_000_000),
    pros: strList(p.pros, 4, 120),
    cons: strList(p.cons, 4, 120),
    quip: str(p.quip, 220),
  }));
  const specs = (Array.isArray(raw.specs) ? raw.specs : []).slice(0, 12).map((s) => ({
    label: str(s.label, 60) || "",
    values: products.map((_, i) => str(s.values?.[i], 80) || "–"),
    best: Array.isArray(s.best) ? s.best.filter((i) => Number.isInteger(i) && i >= 0 && i < products.length) : [],
  }));
  const sources = (Array.isArray(raw.sources) ? raw.sources : [])
    .map((s) => ({ title: str(s.title, 160), url: str(s.url, 500) }))
    .filter((s) => s.url && /^https?:\/\//.test(s.url))
    .slice(0, 16);
  return { products, specs, verdict: str(raw.verdict, 1600) || "", sources };
}

function extractJson(message) {
  // Le JSON final suit la dernière recherche : on lit le texte après le dernier résultat d'outil.
  const blocks = message.content;
  let start = 0;
  blocks.forEach((b, i) => {
    if (b.type !== "text" && b.type !== "thinking") start = i + 1;
  });
  const text = blocks.slice(start).filter((b) => b.type === "text").map((b) => b.text).join("");
  const all = text || blocks.filter((b) => b.type === "text").map((b) => b.text).join("");
  const a = all.indexOf("{");
  const z = all.lastIndexOf("}");
  if (a < 0 || z <= a) throw new Error("no json");
  return JSON.parse(all.slice(a, z + 1));
}

async function ask(client, messages, useFallbacks) {
  const params = {
    model: MODEL,
    max_tokens: 16000,
    system: SYSTEM,
    output_config: { effort: "medium" },
    tools: [
      {
        type: "web_search_20260318",
        name: "web_search",
        max_uses: 8,
        user_location: { type: "approximate", country: "FR", timezone: "Europe/Paris" },
      },
    ],
    messages,
  };
  if (useFallbacks) {
    return client.beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });
  }
  return client.messages.create(params);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée." });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({ error: "La recherche par IA n'est pas encore activée sur ce site (clé API manquante). En attendant, jetez un œil aux catalogues." });
  }
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "inconnu";
  if (limited(ip)) {
    return res.status(429).json({ error: "Vous avez lancé beaucoup de comparaisons d'affilée. Réessayez dans quelques minutes." });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const items = (Array.isArray(body.items) ? body.items : [])
    .map((x) => str(x, 120))
    .filter(Boolean)
    .slice(0, 4);
  const usage = str(body.usage, 160);
  const criteria = str(body.criteria, 200);
  if (items.length < 2) return res.status(400).json({ error: "Indiquez au moins deux produits à comparer." });

  const ask1 =
    `Compare : ${items.map((x, i) => `${i + 1}. ${x}`).join(" ; ")}.` +
    (usage ? `\nUsage prévu : ${usage}.` : "") +
    (criteria ? `\nCritères de l'utilisateur : ${criteria}.` : "") +
    `\nDonne exactement ${items.length} entrées dans "products", dans cet ordre.`;

  const client = new Anthropic();
  let messages = [{ role: "user", content: ask1 }];
  let useFallbacks = true;
  try {
    let msg;
    for (let turn = 0; turn < 4; turn++) {
      try {
        msg = await ask(client, messages, useFallbacks);
      } catch (e) {
        // Si le compte n'a pas accès aux fallbacks, on refait la même demande sans eux.
        if (useFallbacks && e instanceof Anthropic.BadRequestError) {
          useFallbacks = false;
          msg = await ask(client, messages, false);
        } else throw e;
      }
      if (msg.stop_reason !== "pause_turn") break;
      messages = [...messages, { role: "assistant", content: msg.content }];
    }
    if (msg.stop_reason === "refusal") {
      return res.status(422).json({ error: "Je ne peux pas faire cette comparaison. Essayez avec d'autres produits." });
    }
    let data;
    try {
      data = clean(extractJson(msg), items.length);
    } catch {
      return res.status(502).json({ error: "La réponse de l'IA était incomplète. Relancez la comparaison." });
    }
    if (data.products.length < 2) {
      return res.status(502).json({ error: "Je n'ai pas trouvé assez d'informations sur ces produits. Vérifiez les noms et réessayez." });
    }
    return res.status(200).json(data);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ error: "Beaucoup de monde en ce moment. Réessayez dans une minute." });
    }
    if (e instanceof Anthropic.AuthenticationError) {
      return res.status(503).json({ error: "La clé API configurée sur le site n'est pas valide." });
    }
    console.error("compare failed", e?.status, e?.message);
    return res.status(500).json({ error: "La comparaison a échoué. Réessayez dans un instant." });
  }
}
