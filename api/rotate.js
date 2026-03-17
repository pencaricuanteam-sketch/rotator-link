export default function handler(req, res) {
  const links = [
    "https://whatsapp.com/channel/0029VbBYfS99Bb62ay3wky1L/269",
    "https://whatsapp.com/channel/0029VbCW98g3wtb2q3lpu80F/101",
    "https://whatsapp.com/channel/0029Vb7k6Uh2ZjCnDgQqcW0n/101"
  ];

  const randomIndex = Math.floor(Math.random() * links.length);
  const target = links[randomIndex];

  res.writeHead(302, { Location: target });
  res.end();
}
